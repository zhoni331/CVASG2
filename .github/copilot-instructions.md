# GitHub Copilot Instructions for Fruit Detection Project

This project is a fruit detection system with Flask backend and React frontend.

## Project Overview
- **Backend**: Python Flask application with ML model integration point
- **Frontend**: React application for image upload and fruit classification
- **Purpose**: Vision-based fruit type detection from images

## Key Integration Points

### Backend (Python/Flask)
- Main file: `backend/app.py`
- ML model integration location: Lines with `TODO: Integrate model ML here`
- Endpoints:
  - `POST /api/predict` - Image upload and prediction
  - `GET /api/fruits` - Get supported fruit types
  - `GET /health` - Health check

### Frontend (React)
- Main file: `frontend/src/App.js`
- Components in: `frontend/src/components/`
- Key components:
  - `ImageUpload` - Image file handling with drag-drop
  - `PredictionResult` - Display predictions and probabilities
  - `LoadingSpinner` - Loading state indicator

## Setup Instructions
1. Backend: `cd backend && pip install -r requirements.txt && python app.py`
2. Frontend: `cd frontend && npm install && npm start`
3. Backend runs on http://localhost:5000
4. Frontend runs on http://localhost:3000

## Integration Workflow
1. Other team member provides trained ML model
2. Create model wrapper in `backend/model.py`
3. Uncomment integration code in `backend/app.py`
4. Test with frontend
