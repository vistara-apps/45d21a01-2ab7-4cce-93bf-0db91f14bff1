# Dream Weaver 🌙

A privacy-focused Base MiniApp that uses AI to interpret dreams and track patterns, connecting them to your waking life experiences.

## Features

- **AI Dream Interpreter**: Get instant interpretations of your dreams using advanced AI
- **Encrypted Dream Journal**: Secure, private storage of your dream entries
- **Pattern Recognition**: Track recurring themes and emotional trends
- **Farcaster Integration**: Seamless authentication with your on-chain identity
- **Beautiful UI**: Dark theme optimized for mobile with smooth animations

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base network integration via OnchainKit
- **AI**: OpenAI/OpenRouter for dream interpretation
- **Styling**: Tailwind CSS with custom design system
- **Charts**: Recharts for pattern visualization
- **Authentication**: Farcaster ID via MiniKit

## Getting Started

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd dream-weaver
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Fill in your API keys:
   - `NEXT_PUBLIC_ONCHAINKIT_API_KEY`: Your OnchainKit API key
   - `OPENAI_API_KEY`: Your OpenAI API key for dream interpretation

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

## Architecture

### Data Model
- **User**: Farcaster ID, subscription status, creation date
- **Dream**: Encrypted text, AI interpretation, emotions, tags, linked events

### Core Components
- **AppShell**: Main navigation and layout
- **DreamEntryForm**: Dream input with AI processing
- **DreamList**: Display of recorded dreams with interpretations
- **DreamPatterns**: Visualization of dream patterns and trends
- **Settings**: Privacy controls and app preferences

### Privacy Features
- Client-side encryption before storage
- No sensitive data stored in plain text
- Optional IPFS storage via Pinata
- User-controlled data retention

## API Integration

### OpenAI/OpenRouter
- Dream interpretation using GPT models
- Theme and symbol extraction
- Emotional analysis

### Farcaster (via Neynar)
- User authentication
- Profile data retrieval
- On-chain identity verification

### Optional Integrations
- **Supabase**: Backend database for metadata
- **Pinata**: Decentralized storage for encrypted dreams

## Design System

### Colors
- Primary: `hsl(204, 70%, 53%)` (Blue)
- Accent: `hsl(171, 53%, 58%)` (Teal)
- Background: `hsl(230, 30%, 10%)` (Dark Navy)
- Surface: `hsl(220, 24%, 16%)` (Dark Gray)

### Typography
- Display: `text-3xl font-bold`
- Headings: `text-xl font-semibold`
- Body: `text-base leading-normal`

## Deployment

The app is optimized for deployment on Vercel or similar platforms that support Next.js 15.

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Deploy to your preferred platform**
   - Vercel (recommended)
   - Netlify
   - Railway
   - Self-hosted

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For support, please open an issue on GitHub or contact the development team.

---

**Dream Weaver** - Unlock your inner world, one dream at a time. 🌙✨
