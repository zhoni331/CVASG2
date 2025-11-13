# Fruit Detection System

Vision-based fruit classification web application. Upload an image of a fruit and get the type and confidence prediction.

## 📁 Project Structure

```
fruit-detection/
├── backend/              # Python Flask backend
│   ├── app.py           # Main Flask application
│   ├── requirements.txt  # Python dependencies
│   ├── .env.example      # Environment variables template
│   └── models/          # (Add your ML model here)
│
├── frontend/            # React frontend
│   ├── public/          # Static files
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── App.js       # Main app component
│   │   └── index.js     # Entry point
│   ├── package.json     # NPM dependencies
│   └── .gitignore
│
└── README.md            # This file
```

## 🚀 Quick Start

### Prerequisites

- Python 3.8+
- Node.js 14+
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create and activate virtual environment:
```bash
python -m venv venv
venv\Scripts\activate  # On Windows
# source venv/bin/activate  # On macOS/Linux
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Create `.env` file (copy from `.env.example`):
```bash
copy .env.example .env
```

5. Run Flask server:
```bash
python app.py
```

The backend will be available at `http://localhost:5000`

### Frontend Setup

1. In a new terminal, navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm start
```

The frontend will open at `http://localhost:3000`

## 🔌 API Endpoints

### Health Check
```
GET /health
```
Returns backend status.

### Predict Fruit Type
```
POST /api/predict
Content-Type: multipart/form-data

Form Data:
  - image: <image_file>

Response:
{
  "fruit_type": "apple",
  "confidence": 0.95,
  "probabilities": {
    "apple": 0.95,
    "orange": 0.03,
    "banana": 0.02
  }
}
```

### Get Supported Fruits
```
GET /api/fruits

Response:
{
  "fruits": ["apple", "banana", "orange", ...]
}
```

## 🔗 Integration with ML Model

The backend is ready to integrate your trained ML model. Follow these steps:

1. **Create a model wrapper** in `backend/model.py`:
```python
class FruitDetectionModel:
    def __init__(self, model_path):
        # Load your model
        pass
    
    def predict(self, image):
        # Return prediction dictionary
        return {
            'fruit_type': 'apple',
            'confidence': 0.95,
            'probabilities': {...}
        }
    
    def get_supported_fruits(self):
        # Return list of fruit types
        return [...]
```

2. **Uncomment and integrate in `app.py`**:
```python
from model import FruitDetectionModel
model = FruitDetectionModel(model_path=os.getenv('MODEL_PATH'))
```

3. **Use the model in prediction endpoint**:
```python
prediction = model.predict(image)
```

## 📦 Supported File Formats

- JPG/JPEG
- PNG
- Max file size: 16 MB

## 🎨 Frontend Features

- Drag & drop image upload
- Image preview
- Real-time prediction
- Confidence visualization
- Probability distribution chart
- Responsive design

## 🛠️ Tech Stack

### Backend
- Flask 2.3.3
- Flask-CORS 4.0.0
- Pillow 10.0.0
- NumPy 1.24.3
- Python-dotenv 1.0.0

### Frontend
- React 18.2.0
- React-DOM 18.2.0
- Axios 1.4.0
- CSS3

## 📝 Environment Variables

Create `.env` file in backend directory:

```
FLASK_ENV=development
FLASK_DEBUG=true
MODEL_PATH=./models/fruit_detection_model.pth
MAX_UPLOAD_SIZE=16777216
```

## 🐛 Troubleshooting

### CORS Error
Make sure backend is running on `http://localhost:5000` and has CORS enabled.

### Backend not responding
- Check if Flask server is running: `python app.py`
- Verify port 5000 is not in use
- Check firewall settings

### Image upload fails
- Verify file format (JPG/PNG only)
- Check file size (max 16 MB)
- Ensure backend `health` endpoint responds

## 📄 License

This project is provided as-is for educational purposes.

## 🤝 Contributing

1. Backend: Integrate your ML model
2. Frontend: Customize UI/UX as needed
3. Test both components thoroughly

## 📞 Support

For issues or questions about the frontend/backend integration, refer to the comments in `app.py` marked with `TODO`.
