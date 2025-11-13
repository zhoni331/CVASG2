import React, { useState } from 'react';
import axios from 'axios';
import './App.css';
import ImageUpload from './components/ImageUpload';
import PredictionResult from './components/PredictionResult';
import LoadingSpinner from './components/LoadingSpinner';

function App() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleImageSelect = (image) => {
    setSelectedImage(image);
    setPrediction(null);
    setError(null);
  };

  const handlePredict = async () => {
    if (!selectedImage) {
      setError('Please select an image first');
      return;
    }

    const formData = new FormData();
    formData.append('image', selectedImage);

    try {
      setLoading(true);
      setError(null);
      
      const response = await axios.post(
        'http://localhost:5000/api/predict',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      setPrediction(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Error predicting fruit type. Make sure the backend is running on http://localhost:5000');
      console.error('Prediction error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setSelectedImage(null);
    setPrediction(null);
    setError(null);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>🍎 Fruit Detection</h1>
        <p>Vision-based fruit classification system</p>
      </header>

      <div className="container">
        <div className="content">
          <ImageUpload
            onImageSelect={handleImageSelect}
            selectedImage={selectedImage}
          />

          {selectedImage && (
            <div className="button-group">
              <button
                onClick={handlePredict}
                disabled={loading}
                className="btn btn-predict"
              >
                {loading ? 'Analyzing...' : 'Predict Fruit Type'}
              </button>
              <button
                onClick={handleClear}
                disabled={loading}
                className="btn btn-secondary"
              >
                Clear
              </button>
            </div>
          )}

          {loading && <LoadingSpinner />}

          {error && (
            <div className="error-message">
              <p>❌ {error}</p>
            </div>
          )}

          {prediction && <PredictionResult prediction={prediction} />}
        </div>
      </div>

      <footer className="App-footer">
        <p>Backend Status: <span id="status">Checking...</span></p>
      </footer>
    </div>
  );
}

export default App;
