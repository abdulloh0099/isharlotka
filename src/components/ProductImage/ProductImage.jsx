import React, { useState } from 'react';
import { FaMobileAlt, FaHeadphones, FaShieldAlt, FaHockeyPuck, FaMusic, FaUserShield, FaLeaf } from 'react-icons/fa';
import { SiApple } from 'react-icons/si';
import './ProductImage.css';

export const ProductImage = ({ src, alt, category, className = '' }) => {
  const [hasError, setHasError] = useState(false);

  // High quality fallback SVG representations if external images fail or look empty
  const renderFallbackGraphic = () => {
    const isAirPods = category === 'AirPods case' || (alt && alt.toLowerCase().includes('airpods'));
    const isHockey = category === 'Hockey' || (alt && alt.toLowerCase().includes('hockey'));
    const isNature = category === 'Nature' || (alt && alt.toLowerCase().includes('nature'));
    const isMen = category === 'Men' || (alt && alt.toLowerCase().includes('men'));
    const isMusic = category === 'Music' || (alt && alt.toLowerCase().includes('music'));

    if (isAirPods) {
      return (
        <div className="svg-case-fallback airpods-fallback">
          <div className="airpods-case-shape">
            <div className="airpods-lid-line"></div>
            <div className="airpods-indicator"></div>
            <div className="airpods-icon-box">
              <SiApple className="fallback-icon" />
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className={`svg-case-fallback phone-fallback ${isHockey ? 'hockey-theme' : isNature ? 'nature-theme' : isMen ? 'men-theme' : 'default-theme'}`}>
        <div className="phone-mockup-frame">
          <div className="camera-island">
            <div className="lens lens-1"></div>
            <div className="lens lens-2"></div>
            <div className="lens lens-3"></div>
          </div>
          <div className="case-center-artwork">
            {isHockey ? (
              <FaHockeyPuck className="fallback-icon" />
            ) : isNature ? (
              <FaLeaf className="fallback-icon" />
            ) : isMen ? (
              <FaShieldAlt className="fallback-icon" />
            ) : isMusic ? (
              <FaMusic className="fallback-icon" />
            ) : (
              <SiApple className="fallback-icon" />
            )}
            <span className="fallback-title-text">{alt || 'iSharlotka'}</span>
          </div>
        </div>
      </div>
    );
  };

  if (hasError || !src) {
    return renderFallbackGraphic();
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setHasError(true)}
      loading="lazy"
    />
  );
};
