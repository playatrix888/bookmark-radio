import { JSDOM } from 'jsdom';
import { Readability } from '@mozilla/readability';
import axios from 'axios';
import OpenAI from 'openai';
import { spawn } from 'child_process';
import { promises as fs } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Fetch and extract readable text from a URL
 */
async function scrapeUrl(url) {
  try {
    const response = await axios.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; BookmarkRadio/1.0)'
      },
      timeout: 30000
    });

    const dom = new JSDOM(response.data, { url });
    const document = dom.window.document;
    const reader = new Readability(document);
    const article = reader.parse();

    if (!article) {
      throw new Error('Could not parse article');
    }

    return {
      url,
      title: article.title || 'Untitled',
      content: article.textContent || article.excerpt || '',
      excerpt: article.excerpt || ''
    };
  } catch (error) {
    console.error(`Error scraping ${url}:`, error.message);
    return {
      url,
      title: 'Error',
      content: '',
      error: error.message
    };
  }
}

/**
 * Summarize articles using OpenAI API
 */
async function summarizeArticles(articles, apiKey, model = 'gpt-4o-mini') {
  const openai = new OpenAI({ apiKey });

  const validArticles = articles.filter(a => a.content && !a.error);
  const content = validArticles.map(a => `## ${a.title}\n${a.excerpt}\nURL: ${a.url}`).join('\n\n');

  const prompt = `You are a podcast host creating a daily briefing from bookmarked articles. Create an engaging, conversational script that summarizes these articles naturally. Use a friendly, informative tone. Include transitions between topics.

Articles to cover:
${content}

Create a podcast script that:
1. Starts with a friendly opening
2. Covers each article with a brief but informative summary
3. Uses natural transitions
4. Ends with a friendly closing

Keep it conversational and engaging, like a real podcast host talking to listeners.`;

  const completion = await openai.chat.completions.create({
    model,
    messages: [
      { role: 'system', content: 'You are an engaging podcast host who creates daily briefing episodes from curated articles.' },
      { role: 'user', content: prompt }
    ],
    max_tokens: 2000,
    temperature: 0.7
  });

  return completion.choices[0].message.content;
}

/**
 * Generate MP3 from text using OpenAI TTS
 */
async function generateAudio(text, apiKey, outputPath, voice = 'alloy') {
  const openai = new OpenAI({ apiKey });

  const mp3 = await openai.audio.speech.create({
    model: 'tts-1',
    voice,
    input: text
  });

  const buffer = Buffer.from(await mp3.arrayBuffer());
  await fs.writeFile(outputPath, buffer);

  return outputPath;
}

// Export functions for use in demo and tests
export { scrapeUrl, summarizeArticles, generateAudio };

/**
 * Main function to process bookmarks and create podcast
 */
export async function createPodcast(options) {
  const {
    inputFile,
    outputFile = 'podcast.mp3',
    scriptFile,
    apiKey,
    model = 'gpt-4o-mini',
    voice = 'alloy'
  } = options;

  // Read URLs from input file
  const urls = (await fs.readFile(inputFile, 'utf-8'))
    .split('\n')
    .map(line => line.trim())
    .filter(line => line && !line.startsWith('#'));

  if (urls.length === 0) {
    throw new Error('No URLs found in input file');
  }

  console.log(`📚 Found ${urls.length} URLs to process...`);

  // Scrape all articles
  console.log('📖 Scraping articles...');
  const articles = [];
  for (const url of urls) {
    console.log(`  - ${url}`);
    const article = await scrapeUrl(url);
    articles.push(article);
    // Small delay to be respectful
    await new Promise(resolve => setTimeout(resolve, 500));
  }

  const validArticles = articles.filter(a => a.content && !a.error);
  console.log(`✅ Successfully scraped ${validArticles.length}/${urls.length} articles`);

  if (validArticles.length === 0) {
    throw new Error('No valid articles could be scraped');
  }

  // Generate summary script
  console.log('🤖 Generating podcast script with AI...');
  const script = await summarizeArticles(articles, apiKey, model);

  if (scriptFile) {
    await fs.writeFile(scriptFile, script, 'utf-8');
    console.log(`📝 Script saved to ${scriptFile}`);
  }

  // Generate audio
  console.log(`🎙️  Generating audio using ${voice} voice...`);
  await generateAudio(script, apiKey, outputFile, voice);

  console.log(`✅ Podcast saved to ${outputFile}`);
  return { outputFile, script, articles };
}
