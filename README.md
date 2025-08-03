# NyayaSetu - AI-Powered Legal Help Platform

## Project Overview

NyayaSetu is a **Software Project** (not hardware) aimed at building an AI-powered legal help platform for citizens in India. The platform allows users to ask legal questions in simple language and receive guidance based on Indian law.

**Current Status: ~30% Completed**

## Technology Stack

### Backend
- Python (FastAPI)
- LangChain
- NLP APIs
- Firebase (Firestore/Auth)

### Frontend
- React.js

## Features Implemented (30% Completion)

### Frontend
- Complete React.js project setup
- Landing page with information about the platform
- User authentication (Login/Signup) using Firebase Auth
- Dashboard where users can type legal queries
- Integration code to connect to backend API endpoints

### Backend
- Basic FastAPI server setup
- Placeholder API endpoint for processing legal queries
- Project structure for future development

## Project Structure

```
nyayasetu/
├── src/
│   ├── frontend/           # React.js frontend
│   │   ├── public/         # Public assets
│   │   └── src/            # Source code
│   │       ├── components/ # Reusable components
│   │       ├── pages/      # Page components
│   │       ├── services/   # API and Firebase services
│   │       └── assets/     # Images, icons, etc.
│   └── backend/            # FastAPI backend
│       ├── app/            # Main application
│       ├── models/         # Data models
│       ├── services/       # Business logic
│       └── utils/          # Utility functions
└── README.md               # Project documentation
```

## Getting Started

### Prerequisites
- Node.js and npm
- Python 3.8 or higher
- Firebase account

### Frontend Setup

1. Navigate to the frontend directory:
   ```
   cd src/frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Configure Firebase:
   - Create a Firebase project
   - Enable Authentication (Email/Password)
   - Update the Firebase configuration in `src/services/firebase.js`

4. Start the development server:
   ```
   npm start
   ```

### Backend Setup

1. Navigate to the backend directory:
   ```
   cd src/backend
   ```

2. Create a virtual environment:
   ```
   python -m venv venv
   ```

3. Activate the virtual environment:
   - Windows: `venv\Scripts\activate`
   - Unix/MacOS: `source venv/bin/activate`

4. Install dependencies:
   ```
   pip install -r requirements.txt
   ```

5. Start the FastAPI server:
   ```
   cd app
   uvicorn main:app --reload
   ```

## Future Development (Remaining 70%)

- Complete backend implementation with LangChain and NLP integration
- Firestore database integration for storing user queries and responses
- Advanced legal document analysis
- Legal document templates and generation
- User profile management
- Mobile responsiveness improvements
- Legal expert verification system
- Multi-language support for Indian languages

## Disclaimer

NyayaSetu provides general legal information and guidance, not legal advice. For specific legal matters, please consult with a qualified lawyer.

## License

This project is licensed under the MIT License - see the LICENSE file for details.