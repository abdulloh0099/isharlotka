import React from 'react';
import { useShop } from '../../context/ShopContext';
import './Toast.css';
import { FiCheckCircle, FiInfo, FiAlertTriangle } from 'react-icons/fi';

export const Toast = () => {
  const { toast } = useShop();

  if (!toast) return null;

  return (
    <div className={`toast-container toast-${toast.type}`}>
      <div className="toast-content">
        <span className="toast-icon">
          {toast.type === 'success' ? <FiCheckCircle/> : toast.type === 'info' ? <FiInfo/> : <FiAlertTriangle/>}
        </span>
        <span className="toast-message">{toast.message}</span>
      </div>
    </div>
  );
};
