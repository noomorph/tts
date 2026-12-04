# tts

Two bash scripts around OpenAI audio: `bin/tts` (text to speech) and `bin/stt` (speech to text).

## Setup

Needs `curl`, `jq`, `ffmpeg` (`brew install jq ffmpeg`).

```sh
ln -s "$PWD/bin/tts" "$PWD/bin/stt" ~/.local/bin/
security add-generic-password -s openai-api-key -a "$USER" -w   # once (macOS)
```

`$OPENAI_API_KEY`, when set, takes precedence over the Keychain.

## Usage

```sh
echo "Hello world!" | tts -v shimmer -o hello.mp3
tts -i "Cheerful tone." -s < blog.txt
STT_LANG=hr stt recording.m4a > transcript.txt
```

Run `tts --help` or `stt --help` for all options.

## Notes

- You must disclose to users that the voice is AI-generated (per OpenAI policy).

## License

MIT
