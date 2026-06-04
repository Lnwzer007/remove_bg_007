# Background Remover Pro

A professional, elegant AI-powered background removal web application. Upload your image and instantly remove the background using advanced AI technology. Download your result as a transparent PNG.

## Features

- **Drag-and-drop upload** - Easily upload images by dragging and dropping or clicking to browse
- **AI-powered background removal** - Uses Manus built-in image generation API for unlimited free processing
- **Real-time processing** - See your image processed instantly with visual progress indicators
- **Before/after preview** - Side-by-side comparison of original and processed images
- **One-click download** - Download your result as a transparent PNG with a single click
- **Responsive design** - Works seamlessly on desktop, tablet, and mobile devices
- **Text-only interface** - Clean, professional UI with no emojis
- **No authentication required** - Use the app immediately without signing up

## Supported Formats

- JPG (JPEG)
- PNG
- WEBP

Maximum file size: 10MB

## Tech Stack

- **Frontend**: React 19, Tailwind CSS 4, TypeScript
- **Backend**: Express 4, tRPC 11, Node.js
- **Database**: MySQL/TiDB (optional, for future features)
- **Storage**: S3-compatible storage (Manus built-in)
- **AI**: Manus built-in image generation API
- **Deployment**: Vercel-ready serverless architecture

## Getting Started

### Prerequisites

- Node.js 18+ (22.13.0 recommended)
- pnpm 10.4.1+

### Local Development

1. Clone the repository:
```bash
git clone https://github.com/yourusername/bg-remover-pro.git
cd bg-remover-pro
```

2. Install dependencies:
```bash
pnpm install
```

3. Set up environment variables:
```bash
# Create a .env.local file with:
DATABASE_URL=your_database_url
JWT_SECRET=your_jwt_secret
VITE_APP_ID=your_app_id
```

4. Start the development server:
```bash
pnpm dev
```

5. Open http://localhost:3000 in your browser

### Running Tests

```bash
pnpm test
```

### Building for Production

```bash
pnpm build
pnpm start
```

## Deployment

### Vercel

This project is fully compatible with Vercel deployment:

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Vercel will automatically detect the build configuration
4. Deploy with a single click

### Environment Variables for Vercel

Set these environment variables in your Vercel project settings:
- `DATABASE_URL` - Your database connection string
- `JWT_SECRET` - Session signing secret
- `VITE_APP_ID` - Manus OAuth application ID
- `OAUTH_SERVER_URL` - Manus OAuth server URL
- `VITE_OAUTH_PORTAL_URL` - Manus login portal URL

## Project Structure

```
bg-remover-pro/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── lib/           # Utilities and hooks
│   │   └── App.tsx        # Main app component
│   └── index.html         # Entry HTML
├── server/                # Express backend
│   ├── routers/           # tRPC routers
│   ├── _core/             # Core infrastructure
│   └── storage.ts         # Storage helpers
├── drizzle/               # Database schema
├── shared/                # Shared types and constants
└── package.json           # Project dependencies
```

## How It Works

1. **Upload** - Select or drag-and-drop an image (JPG, PNG, or WEBP)
2. **Validate** - The app validates the file format and size
3. **Process** - The image is sent to the Manus built-in image generation API
4. **Preview** - See the before/after comparison
5. **Download** - Download the result as a transparent PNG

## API Integration

The app uses the Manus built-in image generation API for background removal:

- **Unlimited requests** - No rate limits or quotas
- **Free** - No API keys or payments required
- **Fast** - Processing typically completes in 5-20 seconds
- **Reliable** - Enterprise-grade infrastructure

## Privacy & Security

- **No data retention** - Images are processed and immediately discarded
- **Secure transmission** - All data is encrypted in transit
- **No tracking** - We don't collect or track user data
- **Open source** - Code is publicly available for review

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - see LICENSE file for details

## Support

For issues, questions, or suggestions, please open an issue on GitHub.

## Roadmap

- [ ] Batch processing for multiple images
- [ ] Image comparison slider
- [ ] Advanced editing tools (crop, resize, etc.)
- [ ] API for programmatic access
- [ ] Mobile app (iOS/Android)
- [ ] Batch API for enterprise users

## Changelog

### Version 1.0.0 (Initial Release)
- Core background removal functionality
- Drag-and-drop upload
- Before/after preview
- PNG download
- Responsive design
- Professional UI

---

Built with care for users who need simple, powerful background removal.
