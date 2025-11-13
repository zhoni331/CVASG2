# Fruit Detection - Development Guide

## 🎯 Quick Start Commands

### Windows PowerShell

**Terminal 1 (Backend):**
```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
python app.py
```

**Terminal 2 (Frontend):**
```powershell
cd frontend
npm install
npm start
```

### macOS / Linux

**Terminal 1 (Backend):**
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python app.py
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm install
npm start
```

## 📱 Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Health**: http://localhost:5000/health

## 🔧 Development Workflow

### Adding Your ML Model

1. **Create `backend/model.py`:**
```python
import torch
import numpy as np
from PIL import Image

class FruitDetectionModel:
    def __init__(self, model_path):
        # Load your trained model
        self.model = torch.load(model_path)
        self.model.eval()
        self.fruit_types = ['apple', 'banana', 'orange', 'grape', 'strawberry']
    
    def predict(self, image):
        # Preprocess image
        # Run inference
        # Return predictions
        return {
            'fruit_type': 'apple',
            'confidence': 0.95,
            'probabilities': {
                'apple': 0.95,
                'banana': 0.03,
                'orange': 0.02
            }
        }
    
    def get_supported_fruits(self):
        return self.fruit_types
```

2. **Update `backend/app.py`:**
   - Uncomment the model import lines
   - Initialize model at startup
   - Uncomment the model usage in `/api/predict` endpoint

3. **Test:**
   - Upload test images via frontend
   - Check predictions in browser console
   - Verify response format

### Frontend Customization

- **Styling**: Edit `.css` files in `frontend/src/`
- **Components**: Modify React components in `frontend/src/components/`
- **API calls**: Update `axios` endpoints in `frontend/src/App.js`

## 📊 Project Structure

```
.
├── backend/
│   ├── app.py                 # Flask server (endpoints)
│   ├── requirements.txt        # Python packages
│   ├── .env.example           # Environment template
│   └── models/                # Place your model here
│
├── frontend/
│   ├── src/
│   │   ├── App.js             # Main component
│   │   ├── components/        # Reusable components
│   │   │   ├── ImageUpload.js
│   │   │   ├── PredictionResult.js
│   │   │   └── LoadingSpinner.js
│   │   ├── index.js           # Entry point
│   │   └── index.css          # Global styles
│   ├── public/
│   │   └── index.html         # HTML template
│   └── package.json           # NPM packages
│
├── setup.bat                  # Windows setup
├── setup.sh                   # macOS/Linux setup
└── README.md                  # Full documentation
```

## ⚠️ Common Issues

### Port Already in Use
```powershell
# Find process using port 5000
Get-NetTCPConnection -LocalPort 5000 | Select-Object -Property OwningProcess
# Kill the process (replace PID)
Stop-Process -Id <PID> -Force
```

### Dependencies Not Installing
```powershell
# Clear pip cache
pip cache purge
# Upgrade pip first
python -m pip install --upgrade pip
pip install -r requirements.txt
```

### Frontend not connecting to backend
- Verify backend is running on http://localhost:5000
- Check browser console for CORS errors
- Ensure firewall isn't blocking port 5000

## 🚀 Deployment

### Backend (Gunicorn)
```bash
cd backend
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

### Frontend (Build)
```bash
cd frontend
npm run build
# Deploy the 'build' folder to hosting service
```

## 📚 Useful Resources

- Flask Documentation: https://flask.palletsprojects.com/
- React Documentation: https://react.dev/
- PyTorch: https://pytorch.org/
- TensorFlow: https://www.tensorflow.org/

---

**Happy coding! 🚀**
