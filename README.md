# Art Analyzer

An AI-powered artwork analysis tool that examines images across five key dimensions: **Subject**, **Color**, **Composition**, **Style**, and **Mood**.

![Art Analyzer Screenshot](screenshot.png)

## Features

- 🖼️ Drag-and-drop or click-to-upload image input
- 🤖 AI-powered analysis using Claude's vision capabilities
- 🎨 Beautiful dark gallery-inspired interface
- ⚡ Fast, server-side API processing
- 📱 Fully responsive design

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **AI**: Anthropic Claude API
- **Styling**: CSS with CSS Variables
- **Fonts**: EB Garamond + Space Mono

## Getting Started

### Prerequisites

- Node.js 18+ 
- An Anthropic API key ([get one here](https://console.anthropic.com/))

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/art-analyzer.git
   cd art-analyzer
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env.local` file:
   ```bash
   cp .env.example .env.local
   ```

4. Add your Anthropic API key to `.env.local`:
   ```
   ANTHROPIC_API_KEY=your_api_key_here
   ```

5. Run the development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment to Vercel

### One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/art-analyzer)

### Manual Deploy

1. Push your code to a GitHub repository

2. Go to [vercel.com](https://vercel.com) and import your repository

3. Add your environment variable:
   - Name: `ANTHROPIC_API_KEY`
   - Value: Your Anthropic API key

4. Click **Deploy**

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `ANTHROPIC_API_KEY` | Your Anthropic API key | Yes |

## Project Structure

```
art-analyzer/
├── src/
│   └── app/
│       ├── api/
│       │   └── analyze/
│       │       └── route.ts    # API endpoint for analysis
│       ├── globals.css         # Global styles
│       ├── layout.tsx          # Root layout with fonts
│       └── page.tsx            # Main page component
├── .env.example                # Environment template
├── next.config.ts              # Next.js configuration
├── package.json
├── tsconfig.json
└── README.md
```

## Analysis Features

The tool analyzes artwork across five dimensions:

- **Subject**: Main subject matter and what is depicted
- **Color**: Color palette, dominant colors, and relationships
- **Composition**: Element arrangement, space usage, focal points
- **Style**: Artistic style, technique, influences, art movement
- **Mood**: Emotional tone, atmosphere, feelings evoked

## License

MIT License - feel free to use this project for your own purposes.

## Acknowledgments

- Powered by [Anthropic Claude](https://anthropic.com)
- Built with [Next.js](https://nextjs.org)
- Deployed on [Vercel](https://vercel.com)
