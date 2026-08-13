import React, { useEffect, useState } from 'react';
import { useShop } from '../../context/ShopContext';
import './CheckoutModal.css';
import { tr } from '../../i18n';
import { FiX, FiCheckCircle } from 'react-icons/fi';

export const CheckoutModal = ({ isOpen, onClose }) => {
  const { cart, getCartTotal, clearCart, showToast, language } = useShop();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    deliveryMethod: 'courier',
    paymentMethod: 'card',
    comment: ''
  });

  const [errors, setErrors] = useState({});
  const [isSuccess, setIsSuccess] = useState(false);
  const [orderId, setOrderId] = useState(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = oldOverflow; };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const msg={ru:{name:'Введите имя',phone:'Введите номер телефона',valid:'Введите корректный номер',address:'Введите адрес'},uz:{name:'Ismingizni kiriting',phone:'Telefon raqamingizni kiriting',valid:'To‘g‘ri raqam kiriting',address:'Manzilni kiriting'},en:{name:'Enter your name',phone:'Enter your phone number',valid:'Enter a valid phone number',address:'Enter your address'}}[language];
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = msg.name;
    }
    if (!formData.phone.trim()) {
      newErrors.phone = msg.phone;
    } else if (!/^[+0-9\s-()]{7,18}$/.test(formData.phone)) {
      newErrors.phone = msg.valid;
    }
    if (formData.deliveryMethod === 'courier' && !formData.address.trim()) {
      newErrors.address = msg.address;
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      const generatedOrderId = Math.floor(100000 + Math.random() * 900000);
      setOrderId(generatedOrderId);
      setIsSuccess(true);
      clearCart();
      showToast({ru:`Заказ №${generatedOrderId} оформлен`,uz:`№${generatedOrderId} buyurtma qabul qilindi`,en:`Order #${generatedOrderId} confirmed`}[language], 'success');
    }
  };

  const handleClose = () => {
    setIsSuccess(false);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={handleClose}>
      <div className="modal-card fade-in" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={handleClose} aria-label="Закрыть">
          <FiX />
        </button>

        {!isSuccess ? (
          <div className="modal-body">
            <h2 className="modal-title">{tr(language,'checkout')}</h2>
            <form onSubmit={handleSubmit} className="checkout-form">
              {/* Name field */}
              <div className="form-group">
                <label htmlFor="name">{tr(language,'name')} *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder={tr(language,'name')}
                  value={formData.name}
                  onChange={handleChange}
                  className={errors.name ? 'input-error' : ''}
                />
                {errors.name && <span className="error-text">{errors.name}</span>}
              </div>

              {/* Phone field */}
              <div className="form-group">
                <label htmlFor="phone">{tr(language,'phone')} *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="+7 (999) 000-00-00"
                  value={formData.phone}
                  onChange={handleChange}
                  className={errors.phone ? 'input-error' : ''}
                />
                {errors.phone && <span className="error-text">{errors.phone}</span>}
              </div>

              {/* Delivery method */}
              <div className="form-group">
                <label>{tr(language,'delivery')}</label>
                <div className="radio-group">
                  <label className="radio-label">
                    <input
                      type="radio"
                      name="deliveryMethod"
                      value="courier"
                      checked={formData.deliveryMethod === 'courier'}
                      onChange={handleChange}
                    />
                    <span>{tr(language,'courier')}</span>
                  </label>
                  <label className="radio-label">
                    <input
                      type="radio"
                      name="deliveryMethod"
                      value="pickup"
                      checked={formData.deliveryMethod === 'pickup'}
                      onChange={handleChange}
                    />
                    <span>{tr(language,'pickup')}</span>
                  </label>
                </div>
              </div>

              {/* Address field */}
              {formData.deliveryMethod === 'courier' && (
                <div className="form-group">
                  <label htmlFor="address">{tr(language,'address')} *</label>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    placeholder={tr(language,'address')}
                    value={formData.address}
                    onChange={handleChange}
                    className={errors.address ? 'input-error' : ''}
                  />
                  {errors.address && <span className="error-text">{errors.address}</span>}
                </div>
              )}

              {/* Payment method */}
              <div className="form-group">
                <label>{tr(language,'payment')}</label>
                <div className="radio-group">
                  <label className="radio-label">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={formData.paymentMethod === 'card'}
                      onChange={handleChange}
                    />
                    <span>{tr(language,'cardPayment')}</span>
                  </label>
                  <label className="radio-label">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cash"
                      checked={formData.paymentMethod === 'cash'}
                      onChange={handleChange}
                    />
                    <span>{tr(language,'cashPayment')}</span>
                  </label>
                </div>
              </div>

              {/* Order total */}
              <div className="checkout-summary">
                <div className="summary-row">
                  <span>{tr(language,'itemsInOrder')}:</span>
                  <span>{cart.reduce((sum, item) => sum + item.quantity, 0)} шт.</span>
                </div>
                <div className="summary-row total-row">
                  <span>{tr(language,'total')}:</span>
                  <span>{getCartTotal().toLocaleString('ru-RU')} ₽</span>
                </div>
              </div>

              <button type="submit" className="submit-order-btn">
                {tr(language,'confirm')}
              </button>
            </form>
          </div>
        ) : (
          <div className="modal-success-view">
            <div className="success-icon-badge"><FiCheckCircle /></div>
            <h2 className="success-title">{tr(language,'thanks')}</h2>
            <p className="success-desc">#{orderId} — {tr(language,'confirm')}.<br/>{formData.phone}</p>
            <button className="confirm-close-btn" onClick={handleClose}>
              {tr(language,'backShopping')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
