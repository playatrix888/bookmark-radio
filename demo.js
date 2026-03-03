#!/usr/bin/env node

/**
 * Demo script that shows Bookmark Radio working without an API key
 * This demonstrates the scraping and structure with mocked AI/TTS parts
 */

import { scrapeUrl } from './index.js';
import { promises as fs } from 'fs';

const testUrls = [
  'https://example.com',
  'https://www.wikipedia.org/'
];

console.log('🎙️  Bookmark Radio Demo (No API Key Required)\n');
console.log('This demo shows scraping functionality without requiring OpenAI API\n');

// Scrape articles
console.log('📖 Scraping articles...');
const articles = [];

for (const url of testUrls) {
  console.log(`  - ${url}`);
  const article = await scrapeUrl(url);
  articles.push(article);
  await new Promise(resolve => setTimeout(resolve, 500));
}

console.log(`\n✅ Scraped ${articles.length} articles\n`);

// Show what would be sent to AI
console.log('📝 Content that would be summarized:');
console.log('━'.repeat(60));

articles.forEach((article, i) => {
  console.log(`\n[${i + 1}] ${article.title}`);
  console.log(`    URL: ${article.url}`);
  if (article.error) {
    console.log(`    ⚠️  Error: ${article.error}`);
  } else {
    const excerpt = article.excerpt || article.content.substring(0, 150);
    console.log(`    ${excerpt}${article.content.length > 150 ? '...' : ''}`);
  }
});

console.log('\n' + '━'.repeat(60));

console.log('\n🤖 In full operation, this content would be sent to OpenAI GPT-4o-mini');
console.log('   to generate an engaging podcast script.\n');

console.log('🎙️  Then OpenAI TTS would convert that script to MP3 audio.\n');

console.log('✅ Demo complete! The scraping and structure are working.');
console.log('\nTo use the full version:');
console.log('1. Set OPENAI_API_KEY environment variable');
console.log('2. Run: npm start -- -i your-urls.txt -o podcast.mp3\n');

process.exit(0);
