import React from 'react';
import './AdaptiveCaseImage.css';
export const AdaptiveCaseImage=({image,title,model,className=''})=>{const m=model.toLowerCase();const type=m.includes('samsung')?'samsung':m.includes('xiaomi')?'xiaomi':m.includes('pro')&&m.includes('iphone')?'iphone-pro':m.includes('iphone')?'iphone':m.includes('honor')?'honor':'android';return <div className={`adaptive-case-image ${type} ${className}`} style={{'--case-art':`url("${image}")`}} role="img" aria-label={`${title} for ${model}`}><span className="case-camera"><i></i><i></i><i></i><em></em></span></div>};
