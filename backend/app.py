from flask import Flask, request, jsonify
from flask_cors import CORS
from PIL import Image
import io
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

# TODO: Интегрировать модель ML здесь
# from model import FruitDetectionModel
# model = FruitDetectionModel(model_path='path/to/model')

@app.route('/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return jsonify({'status': 'ok', 'message': 'Backend is running'}), 200

@app.route('/api/predict', methods=['POST'])
def predict():
    """
    Endpoint для предсказания типа фрукта по изображению
    
    Expected request:
    - POST /api/predict
    - Content-Type: multipart/form-data
    - Form data: 'image' - файл изображения
    
    Response:
    {
        'fruit_type': 'string',
        'confidence': float,
        'probabilities': {
            'fruit_name': confidence_score
        }
    }
    """
    try:
        # Проверяем наличие файла
        if 'image' not in request.files:
            return jsonify({'error': 'No image file provided'}), 400
        
        file = request.files['image']
        
        if file.filename == '':
            return jsonify({'error': 'No selected file'}), 400
        
        # Проверяем расширение файла
        if not allowed_file(file.filename):
            return jsonify({'error': 'Invalid file type. Allowed: jpg, jpeg, png'}), 400
        
        # Читаем изображение
        image_data = file.read()
        image = Image.open(io.BytesIO(image_data))
        
        # TODO: Передать изображение в модель
        # prediction = model.predict(image)
        # fruit_type = prediction['fruit_type']
        # confidence = prediction['confidence']
        # probabilities = prediction['probabilities']
        
        # Пока возвращаем stub ответ
        prediction = {
            'fruit_type': 'placeholder',
            'confidence': 0.0,
            'probabilities': {},
            'message': 'Model not integrated yet'
        }
        
        return jsonify(prediction), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/fruits', methods=['GET'])
def get_fruit_types():
    """
    Endpoint для получения списка всех поддерживаемых типов фруктов
    
    Response:
    {
        'fruits': ['apple', 'banana', 'orange', ...]
    }
    """
    try:
        # TODO: Получить список из модели
        # fruit_types = model.get_supported_fruits()
        
        fruit_types = []  # Placeholder
        
        return jsonify({'fruits': fruit_types}), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

def allowed_file(filename):
    """Проверка расширения файла"""
    ALLOWED_EXTENSIONS = {'jpg', 'jpeg', 'png'}
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
