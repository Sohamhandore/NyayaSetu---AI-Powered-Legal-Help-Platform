# NyayaSetu Installation Guide

This guide will help you set up the NyayaSetu project on your local machine.

## Prerequisites

### For Backend
- Python 3.8 or higher
- pip (Python package manager)
- Visual Studio Build Tools (for Windows users) - needed for some Python packages

### For Frontend
- Node.js (v14 or higher)
- npm (Node.js package manager)

## Installation Steps

### 1. Clone the Repository

First, clone the repository to your local machine.

### 2. Backend Setup

1. Navigate to the backend directory:
   ```
   cd src/backend
   ```

2. Create a virtual environment:
   ```
   # Windows
   python -m venv venv
   
   # macOS/Linux
   python3 -m venv venv
   ```

3. Activate the virtual environment:
   ```
   # Windows
   venv\Scripts\activate
   
   # macOS/Linux
   source venv/bin/activate
   ```

4. Install dependencies:
   ```
   pip install -r requirements.txt
   ```

   **Note for Windows users**: If you encounter issues with numpy or other packages that require compilation, you may need to install Visual Studio Build Tools. Alternatively, you can try installing pre-compiled wheels:
   ```
   pip install --only-binary=:all: -r requirements.txt
   ```

5. Create a `.env` file based on `.env.example` and add your Firebase configuration.

6. Run the backend server:
   ```
   python run.py
   ```

### 3. Frontend Setup

1. Navigate to the frontend directory:
   ```
   cd src/frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file based on `.env.example` and add your Firebase configuration.

4. Run the development server:
   ```
   npm start
   ```

## Troubleshooting

### Backend Issues

- **Numpy Installation Error**: If you encounter issues with numpy installation, try installing it separately first:
  ```
  pip install numpy --only-binary=:all:
  ```

- **Firebase Admin SDK**: Make sure you have a valid Firebase service account key file and the path is correctly specified in your `.env` file.

### Frontend Issues

- **Node Modules**: If you encounter issues with node modules, try deleting the `node_modules` folder and `package-lock.json` file, then run `npm install` again.

- **Firebase Configuration**: Ensure your Firebase configuration in the `.env` file is correct and matches your Firebase project.

## Next Steps

Once both the backend and frontend are running, you can access the application at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Documentation: http://localhost:8000/docs