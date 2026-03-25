export async function compileAudio(shaderCode, durationSecs = 10, sampleRate = 44100) {
  return new Promise((resolve, reject) => {
    try {
      const numSamples = durationSecs * sampleRate;
      
      // Calculate texture dimensions constraint map
      // We want width * height >= numSamples
      const width = 2048;
      const height = Math.ceil(numSamples / width);
      
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      
      const gl = canvas.getContext('webgl2');
      if (!gl) {
        throw new Error('WebGL2 is not supported in this environment.');
      }
      
      // Float texture extension is necessary for extracting audio samples accurately
      const ext = gl.getExtension('EXT_color_buffer_float');
      if (!ext) {
        throw new Error('Floating point texture rendering is not supported on this hardware.');
      }
      
      const vertexShaderSource = `#version 300 es
        in vec2 position;
        void main() {
          gl_Position = vec4(position, 0.0, 1.0);
        }
      `;
      
      // Robust signature detection: strip comments first to avoid false positives
      const cleanCode = shaderCode
        .replace(/\/\/.*$/gm, '')           // Strip single-line comments
        .replace(/\/\*[\s\S]*?\*\//g, '');  // Strip multi-line comments
      
      const isOutParam = /void\s+mainSound/i.test(cleanCode);
      const isTwoArgs = /vec2\s+mainSound\s*\(\s*int/i.test(cleanCode);
      
      const fragmentShaderSource = `#version 300 es
        precision highp float;
        out vec4 outColor;
        uniform float u_sampleRate;
        uniform vec2 u_resolution;
        
        // --- SHADERTOY COMPATIBILITY ---
        #define iSampleRate u_sampleRate
        #define iTime time
        #define iResolution u_resolution
        ${isOutParam ? '#define USE_OUT_PARAM' : ''}
        ${isTwoArgs ? '#define USE_TWO_ARGS' : ''}
        
        // --- SOURCE CODE INJECTION (LINE 12) ---
        ${shaderCode}
        // -----------------------------
        
        void main() {
          float index = floor(gl_FragCoord.y) * u_resolution.x + floor(gl_FragCoord.x);
          float time = index / u_sampleRate;
          
          vec2 audioVec;
          
          #ifdef USE_OUT_PARAM
            mainSound(audioVec, time);
          #elif defined(USE_TWO_ARGS)
            audioVec = mainSound(int(index), time);
          #else
            audioVec = mainSound(time);
          #endif
          
          outColor = vec4(audioVec.x, audioVec.y, 0.0, 1.0);
        }
      `;
      
      const vs = gl.createShader(gl.VERTEX_SHADER);
      gl.shaderSource(vs, vertexShaderSource);
      gl.compileShader(vs);
      if (!gl.getShaderParameter(vs, gl.COMPILE_STATUS)) {
        throw new Error("Vertex Shader Failure: " + gl.getShaderInfoLog(vs));
      }
      
      const fs = gl.createShader(gl.FRAGMENT_SHADER);
      gl.shaderSource(fs, fragmentShaderSource);
      gl.compileShader(fs);
      
      if (!gl.getShaderParameter(fs, gl.COMPILE_STATUS)) {
        const infoLog = gl.getShaderInfoLog(fs);
        let customError = "SYNTAX FAILURE\n";
        
        if (infoLog.includes("mainSound")) {
          customError += "\n[HARDLINE DIAGNOSIS]: Invalid 'mainSound' signature.\n";
          customError += "EXPECTED: vec2 mainSound(float time)\n";
          customError += "OR: void mainSound(out vec2 fragColor, float time)\n";
        }
        
        throw new Error(customError + infoLog);
      }
      
      const program = gl.createProgram();
      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        throw new Error("Program Link Failure: " + gl.getProgramInfoLog(program));
      }
      
      // Setup framebuffer rendering to float texture
      const targetTexture = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, targetTexture);
      // use gl.RGBA32F for full 32-bit float precision per audio channel
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, width, height, 0, gl.RGBA, gl.FLOAT, null);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
      
      const fb = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, targetTexture, 0);
      
      // Draw screen quad to trigger fragment shader for all pixels
      const positionBuffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
        -1, -1,
         1, -1,
        -1,  1,
        -1,  1,
         1, -1,
         1,  1
      ]), gl.STATIC_DRAW);
      
      gl.useProgram(program);
      
      const posLoc = gl.getAttribLocation(program, "position");
      gl.enableVertexAttribArray(posLoc);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);
      
      const resLoc = gl.getUniformLocation(program, "u_resolution");
      gl.uniform2f(resLoc, width, height);
      
      const srLoc = gl.getUniformLocation(program, "u_sampleRate");
      gl.uniform1f(srLoc, sampleRate);
      
      gl.viewport(0, 0, width, height);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      
      // Read the rendered floats back to the CPU
      const pixels = new Float32Array(width * height * 4);
      gl.readPixels(0, 0, width, height, gl.RGBA, gl.FLOAT, pixels);
      
      // Discard WebGL resources
      gl.deleteFramebuffer(fb);
      gl.deleteTexture(targetTexture);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(positionBuffer);
      
      // Assemble actual audio buffer using Web Audio API
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      const audioCtx = new AudioContext({ sampleRate });
      const audioBuffer = audioCtx.createBuffer(2, numSamples, sampleRate);
      
      const leftChannel = audioBuffer.getChannelData(0);
      const rightChannel = audioBuffer.getChannelData(1);
      
      for (let i = 0; i < numSamples; i++) {
        leftChannel[i] = pixels[i * 4];     // Red channel mapped to Left Audio
        rightChannel[i] = pixels[i * 4 + 1]; // Green channel mapped to Right Audio
      }
      
      resolve({
        buffer: audioBuffer,
        context: audioCtx
      });
      
    } catch(err) {
      reject(err);
    }
  });
}
