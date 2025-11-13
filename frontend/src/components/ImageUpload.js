import React, { useRef } from 'react';
import './ImageUpload.css';

function ImageUpload({ onImageSelect, selectedImage }) {
  const fileInputRef = useRef(null);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Проверяем тип файла
      if (!['image/jpeg', 'image/jpg', 'image/png'].includes(file.type)) {
        alert('Please select a valid image file (JPG or PNG)');
        return;
      }

      // Проверяем размер (max 16MB)
      if (file.size > 16777216) {
        alert('File size must be less than 16MB');
        return;
      }

      onImageSelect(file);
    }
  };

  const handleDrop = (event) => {
    event.preventDefault();
    event.stopPropagation();

    const files = event.dataTransfer.files;
    if (files.length > 0) {
      const file = files[0];
      if (!['image/jpeg', 'image/jpg', 'image/png'].includes(file.type)) {
        alert('Please select a valid image file (JPG or PNG)');
        return;
      }
      onImageSelect(file);
    }
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    event.stopPropagation();
  };

  const handleClick = () => {
    fileInputRef.current.click();
  };

  return (
    <div className="image-upload">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/jpg,image/png"
        onChange={handleFileChange}
        style={{ display: 'none' }}
      />

      {selectedImage ? (
        <div className="image-preview">
          <img
            src={URL.createObjectURL(selectedImage)}
            alt="Selected"
          />
          <p className="image-name">{selectedImage.name}</p>
        </div>
      ) : (
        <div
          className="upload-area"
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onClick={handleClick}
        >
          <div className="upload-icon">📸</div>
          <h3>Upload Image</h3>
          <p>Drag and drop your image here, or click to select</p>
          <p className="file-types">Supported formats: JPG, PNG</p>
        </div>
      )}
    </div>
  );
}

export default ImageUpload;
