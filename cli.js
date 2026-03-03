#!/usr/bin/env node

import { createPodcast } from './index.js';
import { program } from 'commander';
import { existsSync } from 'fs';

program
  .name('bookmark-radio')
  .description('Turn your bookmarked URLs into a daily briefing podcast')
  .version('1.0.0')
  .requiredOption('-i, --input <file>', 'Input file containing URLs (one per line)')
  .option('-o, --output <file>', 'Output MP3 file path', 'podcast.mp3')
  .option('-s, --script <file>', 'Save script to file')
  .option('-k, --api-key <key>', 'OpenAI API key (or set OPENAI_API_KEY env var)')
  .option('-m, --model <model>', 'OpenAI model for summarization', 'gpt-4o-mini')
  .option('-v, --voice <voice>', 'TTS voice (alloy, echo, fable, onyx, nova, shimmer)', 'alloy');

program.parse(process.argv);

const options = program.opts();

// Check for API key
const apiKey = options.apiKey || process.env.OPENAI_API_KEY;
if (!apiKey) {
  console.error('❌ Error: OpenAI API key required');
  console.error('   Set OPENAI_API_KEY environment variable or use --api-key option');
  process.exit(1);
}

// Check input file exists
if (!existsSync(options.input)) {
  console.error(`❌ Error: Input file not found: ${options.input}`);
  process.exit(1);
}

// Run the podcast generation
createPodcast({
  inputFile: options.input,
  outputFile: options.output,
  scriptFile: options.script,
  apiKey,
  model: options.model,
  voice: options.voice
}).catch(error => {
  console.error('❌ Error:', error.message);
  process.exit(1);
});
