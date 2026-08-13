import React from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../../context/ShopContext';
import { categoryText, tr } from '../../i18n';
import './ProductCard.css';
import { FiHeart, FiShoppingCart } from 'react-icons/fi';
import { FaHeart } from 'react-icons/fa';

export const ProductCard = ({ product }) => {
  const { toggleFavorite, isFavorite, addToCart, language } = useShop();
  const favorite = isFavorite(product.id);
  return <article className="product-card">
    <span className="tag-sale">− {product.discount}%</span>
    <button className={`favorite-btn ${favorite ? 'active' : ''}`} onClick={()=>toggleFavorite(product.id)} aria-label={tr(language,'favorites')}>{favorite?<FaHeart/>:<FiHeart/>}</button>
    <Link to={`/product/${product.id}`} className="product-image-link"><img src={product.image} alt={product.title} className="product-image" loading="lazy" /></Link>
    <Link to={`/product/${product.id}`} className="product-title-link">{product.title}</Link>
    <span className="product-category-label">{categoryText(product.category,language)}<br/>{tr(language,'silicone')}</span>
    <div className="product-prices"><b>{product.price} ₽</b><del>{product.oldPrice}₽</del></div>
    <div className="card-actions cart-only"><button onClick={()=>addToCart(product)} aria-label={tr(language,'cart')}><FiShoppingCart/><span>{tr(language,'addCart')}</span></button></div>
  </article>;
};
