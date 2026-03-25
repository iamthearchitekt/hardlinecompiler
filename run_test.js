const cp = require('child_process');
const path = require('path');

const exePath = path.join(__dirname, 'release/win-unpacked/Hardline Compiler.exe');
console.log("Running:", exePath);

const env = Object.assign({}, process.env);
env.ELECTRON_ENABLE_LOGGING = '1';
delete env.ELECTRON_RUN_AS_NODE;

const proc = cp.spawn(exePath, [], { env });

proc.stdout.on('data', d => console.log('STDOUT:', d.toString()));
proc.stderr.on('data', d => console.log('STDERR:', d.toString()));

proc.on('close', code => console.log('EXIT:', code));
