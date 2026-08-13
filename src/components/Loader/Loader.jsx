import React from 'react';
import './Loader.css';

export const Loader = ({ text = "Загрузка товаров..." }) => {
  return (
    <div className="loader-container">
      <div className="spinner"></div>
      <p className="loader-text">{text}</p>
    </div>
  );
};
