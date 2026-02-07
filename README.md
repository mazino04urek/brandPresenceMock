# BrandPresence - Dark Mentions Detection Platform

A production-ready Next.js prototype that demonstrates how brands can detect untagged images ("dark mentions") of their products/logos on social media using visual intelligence.

## Features

### Landing Page
- Hero section with compelling value proposition
- Problem statement with statistics
- "How It Works" section explaining the platform
- Brand showcase with placeholder logos
- Professional footer

### Dashboard
- Brand selector dropdown
- Real-time monitoring status
- Grid of detected social media images
- Platform badges (Instagram, Twitter, Reddit)
- Confidence scores for each detection
- Interactive analysis modal

### Detection Analysis
- Detailed image view
- Brand identification
- Sentiment analysis
- Platform information
- Action buttons:
  - Send Slack Alert (with toast notification)
  - Mark as Lead (with toast notification)

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Notifications**: Sonner (toast notifications)
- **Deployment**: Vercel-ready

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm run start
```

## Project Structure

```
├── app/
│   ├── page.tsx              # Landing page
│   ├── dashboard/
│   │   └── page.tsx          # Dashboard page
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── components/
│   ├── landing/
│   │   ├── Hero.tsx          # Hero section
│   │   ├── Problem.tsx       # Problem section
│   │   ├── HowItWorks.tsx    # How it works section
│   │   ├── BrandShowcase.tsx # Brand showcase
│   │   └── Footer.tsx        # Footer
│   ├── dashboard/
│   │   ├── Sidebar.tsx       # Dashboard sidebar
│   │   ├── TopBar.tsx        # Dashboard top bar
│   │   ├── DetectionGrid.tsx # Grid of detections
│   │   ├── ImageCard.tsx     # Individual image card
│   │   └── AnalysisModal.tsx # Analysis modal
│   └── ui/                   # shadcn/ui components
├── lib/
│   └── mockData.ts           # Mock data for brands and detections
└── public/                   # Static assets
```

## Mock Data

The application uses static mock data defined in `lib/mockData.ts`:

- **4 mock brands**: StrideWear, PureBean Coffee, UrbanFit Apparel, TechPack
- **12 mock detections**: Social media images with platform badges and confidence scores
- **Placeholder images**: From Unsplash (royalty-free)

## Deployment on Vercel

### Quick Deploy

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will automatically detect Next.js and deploy

### Manual Deploy

```bash
npm run build
```

Then upload the `.next` folder to your hosting provider.

## Key Features for Demo

1. **Brand Switching**: Use the dropdown in the sidebar to switch between brands
2. **Image Analysis**: Click "Analyze" on any image to see detailed detection information
3. **Toast Notifications**: Click action buttons to see toast notifications
4. **Responsive Design**: Works on desktop, tablet, and mobile devices
5. **Loading States**: 500ms loading animation when opening analysis modal

## Customization

### Adding New Brands

Edit `lib/mockData.ts` and add to the `mockBrands` array:

```typescript
{
  id: 'brand-5',
  name: 'Your Brand',
  logo: '🏷️',
  color: '#FF6B6B',
}
```

### Adding New Detections

Add to the `mockDetections` array in `lib/mockData.ts`:

```typescript
{
  id: 'det-13',
  imageUrl: 'https://images.unsplash.com/photo-...',
  platform: 'Instagram',
  confidence: 90,
  brandId: 'brand-1',
  sentiment: 'Positive',
  caption: 'Optional caption',
  timestamp: '2024-02-07T12:00:00Z',
}
```

## Design System

- **Primary Color**: Blue (#3B82F6)
- **Accent Color**: Cyan
- **Font**: Inter (Google Fonts)
- **Spacing**: 8px base unit
- **Border Radius**: 0.5rem default

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This is a prototype/demo application.

## Notes

- All data is mock/static
- No backend or API calls
- No authentication required
- Images are from Unsplash (royalty-free)
- No environment variables needed
