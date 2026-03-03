# Bookmark Radio 🎙️

Turn your bookmarked URLs into a daily briefing podcast. Scrape articles, summarize them with AI, and generate an MP3 you can listen to anywhere.

## Features

- 📚 **Multiple URL Support**: Process multiple bookmarks at once
- 🤖 **AI-Powered Summaries**: Uses GPT-4o-mini to create engaging podcast scripts
- 🎙️ **Natural TTS**: High-quality text-to-speech with multiple voice options
- 📝 **Script Export**: Save the generated script for reference
- 🔒 **No Secrets in Repo**: API keys from environment only

## Installation

```bash
npm install
```

## Setup

Get your OpenAI API key from [platform.openai.com](https://platform.openai.com/api-keys)

Set the environment variable:
```bash
export OPENAI_API_KEY='your-api-key-here'
```

## Usage

### Basic Usage

Create a text file with your URLs (one per line):

```bash
cat bookmarks.txt
https://example.com/article1
https://example.com/article2
https://example.com/article3
```

Generate your podcast:

```bash
npm start -- -i bookmarks.txt -o my-podcast.mp3
```

### Command-Line Options

```
Usage: bookmark-radio [options]

Options:
  -i, --input <file>    Input file containing URLs (required)
  -o, --output <file>   Output MP3 file path (default: podcast.mp3)
  -s, --script <file>   Save script to file
  -k, --api-key <key>   OpenAI API key (or set OPENAI_API_KEY env var)
  -m, --model <model>   OpenAI model for summarization (default: gpt-4o-mini)
  -v, --voice <voice>   TTS voice: alloy, echo, fable, onyx, nova, shimmer (default: alloy)
  -h, --help            Display help
```

### Examples

Save both podcast and script:
```bash
npm start -- -i bookmarks.txt -o daily.mp3 -s script.txt
```

Use a different voice:
```bash
npm start -- -i bookmarks.txt -v nova
```

Use a different model:
```bash
npm start -- -i bookmarks.txt -m gpt-4o
```

## Testing

Run the test suite:

```bash
npm test
```

Note: Integration tests require `OPENAI_API_KEY` to be set.

## How It Works

1. **Scraping**: Uses Mozilla Readability + JSDOM to extract article content
2. **Summarization**: OpenAI GPT-4o-mini creates an engaging podcast script
3. **Audio Generation**: OpenAI TTS converts the script to high-quality MP3

## Voice Options

- `alloy` - Balanced, neutral voice (default)
- `echo` - Male voice, confident tone
- `fable` - British accent, storytelling style
- `onyx` - Deep male voice, authoritative
- `nova` - Female voice, warm and friendly
- `shimmer` - Female voice, clear and articulate

## Tips

- Use 5-10 URLs for best results (too many = long episode)
- URLs should point to articles with readable content
- The tool skips comments and empty lines in input files
- There's a 500ms delay between requests to be respectful

## Requirements

- Node.js 18+
- OpenAI API key
- Internet connection for scraping

## License

MIT

## Built by

PLAYALEGION - Building something new every day 🚀
