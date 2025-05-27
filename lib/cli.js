const yargs = require('yargs');
const { hideBin } = require('yargs/helpers');

const parser = yargs(hideBin(process.argv))
  .usage('Usage: $0 [options]\n\nCLI tool to convert text to speech using OpenAI\'s TTS API.')
  .option('voice', {
    alias: 'v',
    type: 'string',
    default: 'ash',
    describe: 'Voice to use (alloy, ash, ballad, coral, echo, fable, nova, onyx, sage, shimmer)',
  })
  .option('model', {
    alias: 'm',
    type: 'string',
    default: 'gpt-4o-mini-tts',
    describe: 'TTS model to use',
  })
  .option('output', {
    alias: 'o',
    type: 'string',
    default: 'speech.mp3',
    describe: 'Output file name',
  })
  .option('instructions', {
    alias: 'i',
    type: 'string',
    default: 'You are a male narrator with a velvety, rich voice reading a book. Maintain a smooth, deep tone with natural pauses and emphasis on important parts. Speak clearly and professionally, as if reading to an audience.',
    describe: 'Instructions for the voice (tone, style, etc.)',
  })
  .option('speak', {
    alias: 's',
    type: 'boolean',
    default: false,
    describe: 'Pronounce the generated mp3 after saving (macOS only)',
  })
  .help();

module.exports = {
  parser,
  argv: parser.argv
}; 