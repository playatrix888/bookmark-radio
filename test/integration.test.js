import { describe, it } from 'node:test';
import assert from 'node:assert';
import { createPodcast } from '../index.js';
import { promises as fs } from 'fs';
import path from 'path';

describe('Bookmark Radio Integration Tests', { timeout: 60000 }, () => {
  const testDir = path.join(process.cwd(), 'test-data');
  const apiKey = process.env.OPENAI_API_KEY;

  it('should skip integration tests if no API key', async () => {
    if (!apiKey) {
      console.log('⚠️  Skipping integration tests (OPENAI_API_KEY not set)');
      return;
    }
  });

  it('should create a podcast from sample URLs', async () => {
    if (!apiKey) return;

    // Create test data directory
    await fs.mkdir(testDir, { recursive: true });

    // Create input file with some test URLs
    const inputFile = path.join(testDir, 'urls.txt');
    const urls = [
      'https://example.com',
      'https://www.wikipedia.org/'
    ];
    await fs.writeFile(inputFile, urls.join('\n'));

    const outputFile = path.join(testDir, 'test-podcast.mp3');
    const scriptFile = path.join(testDir, 'test-script.txt');

    try {
      const result = await createPodcast({
        inputFile,
        outputFile,
        scriptFile,
        apiKey,
        model: 'gpt-4o-mini',
        voice: 'alloy'
      });

      assert.ok(result.outputFile);
      assert.ok(result.script);
      assert.ok(Array.isArray(result.articles));

      // Check that files were created
      const outputExists = await fs.access(outputFile).then(() => true).catch(() => false);
      assert.ok(outputExists, 'Output MP3 file should exist');

      const scriptExists = await fs.access(scriptFile).then(() => true).catch(() => false);
      assert.ok(scriptExists, 'Script file should exist');

      console.log('✅ Integration test passed');
    } finally {
      // Cleanup
      await fs.rm(testDir, { recursive: true, force: true });
    }
  });

  it('should handle empty input file', async () => {
    const inputFile = path.join(testDir, 'empty.txt');
    await fs.mkdir(testDir, { recursive: true });
    await fs.writeFile(inputFile, '# Just a comment\n\n');

    try {
      await createPodcast({
        inputFile,
        outputFile: path.join(testDir, 'test.mp3'),
        apiKey: 'fake-key'
      });
      assert.fail('Should have thrown error for empty input');
    } catch (error) {
      assert.ok(error.message.includes('No URLs'));
    } finally {
      await fs.rm(testDir, { recursive: true, force: true });
    }
  });
});
