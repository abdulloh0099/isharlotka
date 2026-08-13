import React from 'react';
import { Link } from 'react-router-dom';
import './Banner.css';
import { useShop } from '../../context/ShopContext';
import { tr } from '../../i18n';

export const Banner = () => { const {language}=useShop(); return (
  <section className="banner-section">
    <div className="banner-copy">
      <h1>{tr(language,'individual')}</h1>
      <Link className="ready-template" to="/catalog">{tr(language,'ready')} <b>▽<br/>▽<br/>▽</b></Link>
    </div>
    <div className="special-card">
      <img className="special-card-image" src="/promo-plane.png" alt="Бесплатная доставка при заказе" />
    </div>
    <div className="banner-socials"><b>vk</b><b>f</b><b>◎</b><b>✉</b></div>
  </section>
);};
