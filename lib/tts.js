const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { execSync } = require('node:child_process');

const CACHE_DIR = path.join(process.cwd(), '.tts_cache');

function hashText(text) {
  return crypto.createHash('sha256').update(text).digest('hex');
}

function ensureCacheDir() {
  if (!fs.existsSync(CACHE_DIR)) {
    fs.mkdirSync(CACHE_DIR);
  }
}

function chunkText(inputText, maxChunkLength) {
  const paragraphs = inputText.split(/\n\n/);
  const chunks = [];
  let current = '';
  for (const para of paragraphs) {
    if ((current + (current ? '\n\n' : '') + para).length <= maxChunkLength) {
      current += (current ? '\n\n' : '') + para;
    } else {
      if (current) chunks.push(current);
      if (para.length > maxChunkLength) {
        // If a single paragraph is too long, split it further
        for (let i = 0; i < para.length; i += maxChunkLength) {
          chunks.push(para.slice(i, i + maxChunkLength));
        }
        current = '';
      } else {
        current = para;
      }
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

async function generateTTS({ openai, inputText, model, voice, instructions, outputFile, maxChunkLength = 500 }) {
  ensureCacheDir();
  const chunks = chunkText(inputText, maxChunkLength);
  const mp3Paths = [];

  for (const [i, chunk] of chunks.entries()) {
    const hash = hashText(model + ':' + voice + '\n' + chunk);
    const mp3Path = path.join(CACHE_DIR, `${hash}.mp3`);
    mp3Paths.push(mp3Path);
    if (!fs.existsSync(mp3Path)) {
      console.log(`Encoding chunk ${i + 1}/${chunks.length} (length: ${chunk.length})...`);
      const mp3 = await openai.audio.speech.create({
        model,
        voice,
        input: chunk,
        instructions,
      });
      const buffer = Buffer.from(await mp3.arrayBuffer());
      await fs.promises.writeFile(mp3Path, buffer);
    } else {
      console.log(`Chunk ${i + 1}/${chunks.length} (length: ${chunk.length}) is cached.`);
    }
  }

  if (mp3Paths.length === 1) {
    // If only one file, just move it to the output location
    await fs.promises.copyFile(mp3Paths[0], outputFile);
  } else {
    console.log(`Concatenating ${mp3Paths.length} chunks into final output...`);
    // Create a file list for ffmpeg
    const listPath = path.join(CACHE_DIR, `concat_${Date.now()}.txt`);
    const listContent = mp3Paths.map(p => `file '${p.replace(/'/g, "'\\''")}'`).join('\n');
    await fs.promises.writeFile(listPath, listContent);

    // Use ffmpeg to concatenate
    execSync(`ffmpeg -y -f concat -safe 0 -i "${listPath}" -c copy "${outputFile}"`);

    // Optionally, clean up the concat list file
    await fs.promises.unlink(listPath);
  }
}

module.exports = generateTTS; 