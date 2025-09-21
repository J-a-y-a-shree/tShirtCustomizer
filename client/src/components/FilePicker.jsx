// FilePicker.jsx
import React from 'react';
import CustomButton from './CustomButton';
import './FilePicker.css';

const FilePicker = ({ file, setFile, readFile }) => {
  return (
    <div className="filepicker-container">
      <div className="filepicker-input-group">
        <input
          id="file-upload"
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files[0])}
        />
        <label htmlFor="file-upload" className="filepicker-label">
          Upload File
        </label>
        <p className="filepicker-text">
          {file === '' ? 'No file selected' : file.name}
        </p>
      </div>

      <div className="filepicker-actions">
        <CustomButton
          type="outline"
          title="Logo"
          handleClick={() => readFile('logo')}
          customStyles="filepicker-btn-text"
        />
        <CustomButton
          type="filled"
          title="Full"
          handleClick={() => readFile('full')}
          customStyles="filepicker-btn-text"
        />
      </div>
    </div>
  );
};

export default FilePicker;
