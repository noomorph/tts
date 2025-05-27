#!/usr/bin/env node

const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');

require('dotenv').config();
const OpenAI = require('openai');
const { parser, argv } = require('./lib/cli');
const speak = require('./lib/speak');
const readStdin = require('./lib/readStdin');
const generateTTS = require('./lib/tts');

const apiKey = process.env.OPENAI_API_KEY;
if (!apiKey) {
  console.error('Error: OPENAI_API_KEY environment variable not set.');
  process.exit(1);
}

const openai = new OpenAI({ apiKey });

// If stdin is a TTY, show help and exit
if (process.stdin.isTTY) {
  parser.showHelp();
  process.exit(1);
}

async function main() {
  const inputText = await readStdin();
  if (!inputText) {
    console.error('No input text provided. Pipe text to stdin.');
    process.exit(1);
  }
  const outputFile = path.resolve(argv.output);
  await generateTTS({
    openai,
    inputText,
    model: argv.model,
    voice: argv.voice,
    instructions: argv.instructions,
    outputFile,
  });
  console.log(`Audio saved to ${argv.output}`);
  if (argv.speak) {
    try {
      speak(outputFile);
    } catch (e) {
      console.error('Failed to play audio:', e.message || e);
    }
  }
}

main().catch(err => {
  console.error('Error generating speech:', err.message || err);
  process.exit(1);
}); 