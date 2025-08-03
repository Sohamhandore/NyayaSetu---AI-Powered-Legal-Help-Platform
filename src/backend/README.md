# NyayaSetu Backend

This is the backend service for NyayaSetu, an AI-powered legal help platform built with FastAPI and LangChain.

## Features

- RESTful API for processing legal queries
- Integration with Firebase for authentication
- LangChain integration for NLP processing
- Scalable architecture

## Getting Started

### Prerequisites

- Python 3.8 or higher
- pip (Python package manager)
- Firebase project with service account

### Installation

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
   - macOS/Linux: `source venv/bin/activate`

4. Install dependencies:
   ```
   pip install -r requirements.txt
   ```

5. Create a `.env` file based on `.env.example` and add your configuration.

### Running the Development Server

```
python run.py
```

The API will be available at [http://localhost:8000](http://localhost:8000).

## Project Structure

- `app/` - Main application package
  - `main.py` - FastAPI application entry point
- `models/` - Pydantic models for request/response validation
- `services/` - Business logic and external service integrations
- `utils/` - Utility functions and helpers
- `requirements.txt` - Python dependencies
- `run.py` - Script to run the application

## API Documentation

When the server is running, you can access the auto-generated API documentation at:

- Swagger UI: [http://localhost:8000/docs](http://localhost:8000/docs)
- ReDoc: [http://localhost:8000/redoc](http://localhost:8000/redoc)