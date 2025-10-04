# Laécio.AI - Spreadsheet Processor

A beautiful web application that processes spreadsheets with AI-powered insights.

## Features

- Modern, responsive React frontend with beautiful UI
- API key authentication with a fixed key for all users
- Spreadsheet processing capabilities (XLSX, XLS, CSV)
- AI-powered data analysis and insights
- Docker deployment ready

## Project Structure

```
.
├── app/                    # Backend API (FastAPI)
│   ├── main.py            # Main application entry point
│   ├── db.py              # Database utilities
│   ├── spreadsheet_processor.py # Spreadsheet processing logic
│   └── utils.py           # Utility functions
├── frontend/              # React frontend
│   ├── public/            # Static assets
│   ├── src/               # React source code
│   │   ├── App.jsx        # Main application component
│   │   ├── App.css        # Application styles
│   │   └── index.js       # Entry point
│   ├── package.json       # Frontend dependencies
│   └── build/             # Production build
├── Dockerfile             # Docker configuration
├── render.yaml            # Render deployment config
└── requirements.txt       # Python dependencies
```

## Getting Started

### Prerequisites

- Python 3.8+
- Node.js 14+
- npm 6+

### Installation

1. **Install backend dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

2. **Install frontend dependencies:**
   ```bash
   cd frontend
   npm install
   ```

### Running the Application

1. **Start the backend server:**
   ```bash
   uvicorn app.main:app --host 0.0.0.0 --port 8000
   ```

2. **Build and serve the frontend:**
   ```bash
   cd frontend
   npm run build
   npx serve -s build
   ```

3. **Access the application:**
   Open your browser and navigate to `http://localhost:3000`

### API Usage

The API is protected with a fixed API key: `fixed-api-key-12345`

#### Endpoints

- `GET /api/` - API root
- `GET /api/health` - Health check
- `POST /api/process-spreadsheet` - Process spreadsheet file

Example API call:
```javascript
const formData = new FormData();
formData.append('file', file);

fetch('http://localhost:8000/api/process-spreadsheet', {
  method: 'POST',
  headers: {
    'X-API-Key': 'fixed-api-key-12345'
  },
  body: formData
})
```

### Docker Deployment

Build and run with Docker:
```bash
docker build -t laecio-ai .
docker run -p 8000:8000 laecio-ai
```

## Development

### Backend Development

```bash
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

### Frontend Development

```bash
cd frontend
npm start
```

## License

This project is licensed under the MIT License.