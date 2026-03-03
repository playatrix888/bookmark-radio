# Quick Start Guide

## Installation & Setup

```bash
# Install dependencies
npm install

# Set your OpenAI API key
export OPENAI_API_KEY='sk-your-key-here'

# Or create a .env file (see .env.example)
```

## Basic Usage

1. **Create a file with your URLs** (one per line):
   ```bash
   cat bookmarks.txt
   https://example.com/article1
   https://example.com/article2
   ```

2. **Generate your podcast**:
   ```bash
   npm start -- -i bookmarks.txt -o my-podcast.mp3
   ```

3. **Listen to your podcast!** 🎧

## Common Commands

```bash
# Save both audio and script
npm start -- -i bookmarks.txt -o podcast.mp3 -s script.txt

# Use a different voice
npm start -- -i bookmarks.txt -v nova

# Check help
npm start -- --help
```

## Testing Without API Key

```bash
# Run demo (shows scraping without needing API key)
node demo.js

# Run tests (mocked tests work without API)
npm test
```

## Tips

- Works best with 5-10 articles
- Articles should have readable content (not just headlines)
- Takes ~30-60 seconds per article to process
- MP3 files are saved locally

## Need Help?

- Read the full [README.md](README.md)
- Run `npm start -- --help` for all options
