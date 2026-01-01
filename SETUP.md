# GitVibe Setup Instructions

## Prerequisites
- Node.js 18+ installed
- OpenAI API key (get one at https://platform.openai.com/api-keys)

## Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd /Users/vivek/Desktop/gitvibe
   ```

2. **Install dependencies** (already done)
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   Create a `.env.local` file in the root directory:
   ```bash
   touch .env.local
   ```
   
   Add your OpenAI API key:
   ```
   OPENAI_API_KEY=sk-your-actual-api-key-here
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open the app**
   
   Navigate to http://localhost:3000

## Usage

1. Enter a GitHub username (e.g., `leerob`, `shadcn`, `torvalds`)
2. Click "Generate"
3. View the Vibe Card and AI-generated caption
4. Click the copy button to copy the caption to clipboard

## Features

- **GitHub Activity Fetching**: Pulls public commit data from GitHub API
- **Grind Score**: Categorizes activity level (Rest Day, Steady Shipping, Flow State, God Mode)
- **AI Caption Generation**: Uses GPT-4o-mini to create viral social media captions
- **Fallback Mode**: If OpenAI API fails, uses template-based caption generation
- **Visual Card**: Beautiful, screenshot-ready card with cyber aesthetic

## Troubleshooting

- **"Failed to generate caption"**: Check that your `OPENAI_API_KEY` is set correctly in `.env.local`
- **"User not found"**: Verify the GitHub username is correct and the user has public activity
- **No commits shown**: The user may not have commits for today's date
