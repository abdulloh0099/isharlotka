import React from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../../context/ShopContext';
import './Cart.css';
import { tr } from '../../i18n';
import { FiShoppingBag } from 'react-icons/fi';

export const Cart = () => {
  const { cart, removeFromCart, updateQuantity, getCartSubtotal, getCartDiscountRate, getCartDiscount, getCartTotal, language } = useShop();

  const cartTotal = getCartTotal();

  return (
    <div className="page-wrapper cart-page fade-in">
      <div className="container">
        <h1 className="cart-page-title">{tr(language,'cart')}</h1>

        {cart.length > 0 ? (
          <div className="cart-content-grid">
            {/* Left Items Column */}
            <div className="cart-items-list">
              {cart.map((item, index) => {
                const itemTotal = item.product.price * item.quantity;

                return (
                  <div key={`${item.product.id}-${index}`} className="cart-item-card">
                    {/* Trash Delete Button */}
                    <button
                      className="cart-item-delete-btn"
                      onClick={() => removeFromCart(item.product.id, item.selectedColor)}
                      aria-label="Удалить из корзины"
                    >
                      <svg width="18" height="20" viewBox="0 0 18 20" fill="none">
                        <path d="M14 5V18H4V5H14ZM12.5 0H5.5L4.5 1H1V3H17V1H13.5L12.5 0Z" fill="#DF4759"/>
                      </svg>
                    </button>

                    <div className="cart-item-main">
                      {/* Product Image */}
                      <Link to={`/product/${item.product.id}`} className="cart-item-img-box">
                        <img src={item.product.image} alt={item.product.title} />
                      </Link>

                      {/* Info & Title */}
                      <div className="cart-item-info">
                        <Link to={`/product/${item.product.id}`} className="cart-item-title">
                          {item.product.title}
                        </Link>
                        <span className="cart-item-unit-price">
                          {item.product.price.toLocaleString('ru-RU')} ₽
                        </span>
                      </div>
                    </div>

                    {/* Quantity & Subtotal Row */}
                    <div className="cart-item-controls-row">
                      <div className="cart-qty-controller">
                        <button
                          className="cart-qty-btn"
                          onClick={() => updateQuantity(item.product.id, -1, item.selectedColor)}
                          disabled={item.quantity <= 1}
                        >
                          -
                        </button>
                        <span className="cart-qty-val">{item.quantity}</span>
                        <button
                          className="cart-qty-btn"
                          onClick={() => updateQuantity(item.product.id, 1, item.selectedColor)}
                        >
                          +
                        </button>
                      </div>

                      <div className="cart-item-subtotal">
                        {itemTotal.toLocaleString('ru-RU')} ₽
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Summary Order Card */}
            <div className="cart-summary-card">
              <div className="summary-card-body">
                <div className="summary-detail-row"><span>{tr(language,'subtotal')}</span><b>{getCartSubtotal().toLocaleString('ru-RU')} ₽</b></div>
                {getCartDiscountRate()>0&&<div className="summary-detail-row discount-row"><span>{tr(language,'orderDiscount')} ({getCartDiscountRate()}%)</span><b>−{getCartDiscount().toLocaleString('ru-RU')} ₽</b></div>}
                <div className="summary-header-row">
                  <span>{tr(language,'total').toUpperCase()}</span>
                  <span className="summary-total-price">
                    {cartTotal.toLocaleString('ru-RU')} ₽
                  </span>
                </div>

                <Link className="checkout-trigger-btn" to="/checkout">
                  {tr(language,'checkout')}
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <div className="cart-empty-card">
            <div className="empty-cart-illustration"><FiShoppingBag/></div>
            <h2 className="empty-cart-title">{tr(language,'emptyCart')}</h2>
            <p className="empty-cart-desc">
              {tr(language,'notFound')}
            </p>
            <Link to="/catalog" className="go-catalog-btn">
              {tr(language,'goCatalog')}
            </Link>
          </div>
        )}
      </div>

    </div>
  );
};
