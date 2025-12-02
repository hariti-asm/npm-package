#!/usr/bin/env node
const { normalize } = require('../index');

const args = process.argv.slice(2);
if (!args.length) {
  console.log('Usage: unaccent "Some Text" [--no-lower] [--no-space] [--replace-space=-]');
  process.exit(0);
}

const text = args[0];
const opts = {
  lower: !args.includes('--no-lower'),
  keepSpaces: !args.includes('--no-space'),
};

const replaceArg = args.find(a => a.startsWith('--replace-space='));
if (replaceArg) opts.spaceReplacement = replaceArg.split('=')[1];

console.log(normalize(text, opts));
