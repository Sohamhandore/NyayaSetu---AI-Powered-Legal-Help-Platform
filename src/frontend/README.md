# NyayaSetu Frontend

This is the frontend application for NyayaSetu, an AI-powered legal help platform built with React.

## Features

- User authentication (register, login, logout)
- Dashboard for submitting legal queries
- Responsive design for all devices
- Integration with Firebase for authentication
- API integration with the backend service

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the frontend directory:
   ```
   cd src/frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file based on `.env.example` and add your Firebase configuration.

### Running the Development Server

```
npm start
```

The application will be available at [http://localhost:3000](http://localhost:3000).

### Building for Production

```
npm run build
```

This will create an optimized production build in the `build` folder.

## Project Structure

- `public/` - Static assets and HTML template
- `src/` - Source code
  - `assets/` - Images, icons, and other static assets
  - `components/` - Reusable UI components
  - `pages/` - Page components
  - `services/` - API and authentication services
  - `App.js` - Main application component
  - `index.js` - Application entry point