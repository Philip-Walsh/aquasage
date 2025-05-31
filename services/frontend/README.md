# AquaSage Frontend

The frontend service for AquaSage, built with Next.js 14, React 18, and Tailwind CSS.

## Features

- 🎨 Modern, responsive UI with dark mode support
- 🔄 Real-time updates using WebSocket
- 📱 Mobile-first design
- 🎯 TypeScript for type safety
- 🎨 Tailwind CSS for styling
- 🔍 SEO optimized
- 🚀 Server-side rendering

## Development

### Prerequisites

- Node.js 18+
- npm or yarn

### Setup

1. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

2. Start the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

3. Access the application at http://localhost:3000

### Building for Production

```bash
npm run build
# or
yarn build
```

### Running in Production

```bash
npm start
# or
yarn start
```

## Project Structure

```
frontend/
├── src/
│   ├── app/           # Next.js app directory
│   ├── components/    # React components
│   ├── contexts/      # React contexts
│   ├── hooks/         # Custom React hooks
│   ├── styles/        # Global styles
│   └── utils/         # Utility functions
├── public/            # Static files
└── package.json       # Dependencies and scripts
```

## Environment Variables

Create a `.env.local` file with the following variables:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run test` - Run tests

## Contributing

1. Follow the TypeScript and React best practices
2. Use Tailwind CSS for styling
3. Write meaningful commit messages
4. Update documentation as needed

## License

This project is licensed under the MIT License. 