import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useShop } from '../../context/ShopContext';
import { tr } from '../../i18n';
import './Checkout.css';
import { FiCheckCircle, FiArrowRight, FiShield } from 'react-icons/fi';

export const Checkout = () => {
  const { cart, getCartSubtotal, getCartDiscountRate, getCartDiscount, getCartTotal, language, saveOrder, showToast } = useShop();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name:'', phone:'', address:'', deliveryMethod:'courier', paymentMethod:'card', cardNumber:'', cardName:'', expiry:'', cvv:'' });
  const [errors, setErrors] = useState({});
  const change = e => {
    let { name, value } = e.target;
    if (name === 'cardNumber') value = value.replace(/\D/g,'').slice(0,16).replace(/(.{4})/g,'$1 ').trim();
    if (name === 'expiry') value = value.replace(/\D/g,'').slice(0,4).replace(/^(\d{2})(\d)/,'$1/$2');
    if (name === 'cvv') value = value.replace(/\D/g,'').slice(0,3);
    setForm(p => ({...p,[name]:value})); setErrors(p => ({...p,[name]:''}));
  };
  const submit = e => {
    e.preventDefault(); const n={};
    if(!form.name.trim()) n.name=tr(language,'requiredField');
    if(!/^[+0-9\s()-]{7,18}$/.test(form.phone)) n.phone=tr(language,'invalidPhone');
    if(form.deliveryMethod==='courier'&&!form.address.trim()) n.address=tr(language,'requiredField');
    if(form.paymentMethod==='card'){
      if(form.cardNumber.replace(/\s/g,'').length!==16)n.cardNumber=tr(language,'invalidCard');
      if(!form.cardName.trim())n.cardName=tr(language,'requiredField');
      if(!/^\d{2}\/\d{2}$/.test(form.expiry))n.expiry=tr(language,'invalidExpiry');
      if(form.cvv.length!==3)n.cvv=tr(language,'invalidCvv');
    }
    setErrors(n); if(Object.keys(n).length)return;
    const order=saveOrder({...form,cardNumber:form.paymentMethod==='card'?`•••• ${form.cardNumber.slice(-4)}`:'' ,cvv:''});
    showToast(`${tr(language,'order')} #${order.id} ${tr(language,'accepted')}`,'success'); navigate(`/orders?created=${order.id}`);
  };
  if(!cart.length) return <div className="checkout-empty page-wrapper"><div className="empty-order-icon"><FiCheckCircle/></div><h1>{tr(language,'emptyCart')}</h1><Link to="/catalog">{tr(language,'goCatalog')}</Link></div>;
  const count=cart.reduce((s,i)=>s+i.quantity,0);
  return <div className="checkout-page page-wrapper"><div className="container checkout-shell">
    <div className="checkout-heading"><span>{tr(language,'secureCheckout')}</span><h1>{tr(language,'checkout')}</h1></div>
    <form className="checkout-layout" onSubmit={submit}>
      <div className="checkout-panels">
        <section className="premium-panel"><div className="panel-index">01</div><div className="panel-content"><h2>{tr(language,'contactDetails')}</h2><div className="field-grid"><Field label={tr(language,'name')} name="name" value={form.name} onChange={change} error={errors.name}/><Field label={tr(language,'phone')} name="phone" value={form.phone} onChange={change} error={errors.phone}/><Field full label={tr(language,'address')} name="address" value={form.address} onChange={change} error={errors.address}/></div><div className="choice-row"><Choice name="deliveryMethod" value="courier" checked={form.deliveryMethod==='courier'} onChange={change} title={tr(language,'courier')}/><Choice name="deliveryMethod" value="pickup" checked={form.deliveryMethod==='pickup'} onChange={change} title={tr(language,'pickup')}/></div></div></section>
        <section className="premium-panel"><div className="panel-index">02</div><div className="panel-content"><h2>{tr(language,'paymentDetails')}</h2><div className="choice-row payment-choice"><Choice name="paymentMethod" value="card" checked={form.paymentMethod==='card'} onChange={change} title={tr(language,'cardPayment')}/><Choice name="paymentMethod" value="cash" checked={form.paymentMethod==='cash'} onChange={change} title={tr(language,'cashPayment')}/></div>{form.paymentMethod==='card'&&<div className="bank-card-section"><div className="card-preview"><span className="card-chip"></span><b>iSharlotka</b><strong>{form.cardNumber||'0000 0000 0000 0000'}</strong><small>{form.cardName||tr(language,'cardholder')}</small><em>{form.expiry||'MM/YY'}</em></div><div className="card-fields"><Field full label={tr(language,'cardNumber')} name="cardNumber" value={form.cardNumber} onChange={change} error={errors.cardNumber} inputMode="numeric"/><Field full label={tr(language,'cardholder')} name="cardName" value={form.cardName} onChange={change} error={errors.cardName}/><div className="two-fields"><Field label={tr(language,'expiry')} name="expiry" value={form.expiry} onChange={change} error={errors.expiry}/><Field label="CVV" name="cvv" type="password" value={form.cvv} onChange={change} error={errors.cvv} inputMode="numeric"/></div></div></div>}</div></section>
      </div>
      <aside className="order-review"><h2>{tr(language,'yourOrder')}</h2><div className="review-items">{cart.map(i=><div className="review-item" key={i.product.id}><img src={i.product.image} alt={i.product.title}/><div><b>{i.product.title}</b><small>{i.quantity} × {i.product.price} ₽</small></div></div>)}</div><div className="review-line"><span>{tr(language,'itemsInOrder')}</span><b>{count}</b></div><div className="review-line"><span>{tr(language,'subtotal')}</span><b>{getCartSubtotal().toLocaleString()} ₽</b></div>{getCartDiscountRate()>0&&<div className="review-line checkout-discount"><span>{tr(language,'orderDiscount')} ({getCartDiscountRate()}%)</span><b>−{getCartDiscount().toLocaleString()} ₽</b></div>}<div className="review-total"><span>{tr(language,'total')}</span><strong>{getCartTotal().toLocaleString()} ₽</strong></div><button className="premium-pay-button">{tr(language,'confirm')} <FiArrowRight/></button><p className="secure-note"><FiShield/> {tr(language,'secureNote')}</p></aside>
    </form>
  </div></div>;
};

const Field=({label,error,full,...props})=><label className={`premium-field ${full?'full':''}`}><span>{label}</span><input {...props}/>{error&&<small>{error}</small>}</label>;
const Choice=({title,...props})=><label className="premium-choice"><input type="radio" {...props}/><span><i></i>{title}</span></label>;
