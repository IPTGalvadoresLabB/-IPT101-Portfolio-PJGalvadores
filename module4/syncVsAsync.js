const fs = require('node:fs');

console.log('Synchronous read:');
const syncText = fs.readFileSync(__filename, 'utf8');
console.log(`Read ${syncText.length} characters before continuing.`);

console.log('\nAsynchronous read:');
fs.readFile(__filename, 'utf8', (error, asyncText) => {
  if (error) {
    console.error('Could not read this file:', error.message);
    return;
  }

  console.log(`Read ${asyncText.length} characters in the callback.`);
});

console.log('This line runs before the asynchronous read callback.');
