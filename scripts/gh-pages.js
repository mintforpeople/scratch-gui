const {execFileSync} = require('child_process');

const commitHash = execFileSync('git', ['log', '--pretty=format:%H', '-n1'], {
    encoding: 'utf8'
}).trim();

const ghPagesBin = require.resolve('gh-pages/bin/gh-pages.js');
const args = [
    ghPagesBin,
    '-t',
    '-d',
    'build',
    '-m',
    `[skip ci] Build for ${commitHash}`,
    ...process.argv.slice(2)
];

execFileSync(process.execPath, args, {stdio: 'inherit'});
