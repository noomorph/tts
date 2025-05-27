# tts

A simple CLI tool to convert text to speech using OpenAI's TTS API.

## Features
- Read text from stdin (pipe or redirect)
- Choose voice, model, output file, and instructions
- Saves audio as an MP3 (or other supported formats)

## Setup

1. **Install dependencies:**
   ```sh
   npm install
   ```

2. **Set your OpenAI API key:**
   - Export it in your shell:
     ```sh
     export OPENAI_API_KEY=sk-...
     ```
   - Or create a `.env` file:
     ```sh
     echo "OPENAI_API_KEY=sk-..." > .env
     ```

## Usage

Pipe text into the tool and specify options as needed:

```sh
cat file.txt | node index.js --voice coral --output myaudio.mp3
```

Or use with echo:

```sh
echo "Hello world!" | node index.js -v shimmer -o hello.mp3
```

### Options
- `--voice`, `-v`         Voice to use (default: alloy)
- `--model`, `-m`         TTS model (default: gpt-4o-mini-tts)
- `--output`, `-o`        Output file name (default: speech.mp3)
- `--instructions`, `-i`  Instructions for the voice (tone, style, etc.)
- `--help`                Show help

### Example

```sh
cat blog.txt | node index.js -v coral -o blog.mp3 -i "Speak in a cheerful and positive tone."
```

## Notes
- Requires Node.js 18+
- You must disclose to users that the voice is AI-generated (per OpenAI policy)

## License
MIT 