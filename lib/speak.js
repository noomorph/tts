const { exec } = require('child_process');
const os = require('os');

module.exports = function speak(filePath) {
  if (os.platform() === 'darwin') {
    exec(`afplay ${JSON.stringify(filePath)}`, err => {
      if (err) {
        console.error('Error playing audio:', err.message || err);
      }
    });
  } else {
    console.warn('Audio playback is only supported on macOS.');
  }
}; 