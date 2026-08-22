import React, { useState, useEffect } from 'react';
import { X, Send, ShoppingBag, Plus, Minus } from 'lucide-react';
import Swal from 'sweetalert2';

export default function FoodOrderModal({ isOpen, onClose, itemName, itemPrice, itemSize }) {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [itemName]);

  if (!isOpen) return null;

  const totalPrice = itemPrice === 0 ? 'As per MRP' : `₹${quantity * itemPrice}`;

  const handleSendOrder = () => {
    if (!name.trim() || !address.trim() || !phone.trim()) {
      Swal.fire({
        icon: 'error',
        title: 'Missing Details',
        text: 'Please fill all details properly (Name, Address & Phone)',
        confirmButtonColor: '#ff512f',
        background: '#161b26',
        color: '#ffffff'
      });
      return;
    }

    const sizeLine = itemSize ? `Size: ${itemSize}\n` : '';
    const totalLine = itemPrice === 0 
      ? 'Price: As per MRP\n\n'
      : `Total Amount: ₹${quantity * itemPrice}\n\n`;

    const msg = 
      `Hello Foodland Cafe 🍔\n\n` +
      `*NEW ORDER DETAILS*\n` +
      `Item: ${itemName}\n` +
      sizeLine +
      `Qty: ${quantity}\n` +
      totalLine +
      `Customer Name: ${name}\n` +
      `Delivery Address: ${address}\n` +
      `Contact Phone: ${phone}`;

    Swal.fire({
      icon: 'success',
      title: 'Order Placed 🚀',
      text: 'Opening WhatsApp to send order to Foodland Cafe...',
      timer: 1500,
      showConfirmButton: false,
      background: '#161b26',
      color: '#ffffff'
    });

    setTimeout(() => {
      window.open(`https://wa.me/918442004815?text=${encodeURIComponent(msg)}`, '_blank');
      onClose();
    }, 1500);
  };

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className="popup-card" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3>Place Your Order</h3>
          <button 
            className="btn-icon" 
            onClick={onClose}
            style={{ width: '32px', height: '32px', background: 'rgba(255,255,255,0.1)', color: '#fff', border: 'none' }}
          >
            <X size={16} />
          </button>
        </div>

        <div style={{ background: 'rgba(255, 153, 102, 0.15)', padding: '12px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-orange)' }}>
          <div style={{ fontWeight: '700', fontSize: '1rem', color: '#fff' }}>{itemName}</div>
          {itemSize && <div style={{ fontSize: '0.82rem', color: 'var(--accent-gold)' }}>Selected Size: {itemSize}</div>}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <input 
            type="text" 
            className="input-field" 
            placeholder="Your Full Name *"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input 
            type="text" 
            className="input-field" 
            placeholder="Delivery Address *"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
          <input 
            type="tel" 
            className="input-field" 
            placeholder="Phone Number *"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>

        {/* Quantity Counter */}
        <div className="qty-counter">
          <button 
            className="qty-btn" 
            onClick={() => setQuantity(prev => (prev > 1 ? prev - 1 : 1))}
          >
            -
          </button>
          <span className="qty-value">{quantity}</span>
          <button 
            className="qty-btn" 
            onClick={() => setQuantity(prev => prev + 1)}
          >
            +
          </button>
        </div>

        {/* Total Calculation */}
        <div className="total-display">
          Total: {totalPrice}
        </div>

        <button 
          className="order-btn-custom" 
          onClick={handleSendOrder}
          style={{ width: '100%', justifyContent: 'center', padding: '12px', fontSize: '1rem' }}
        >
          <Send size={18} /> Confirm & Send via WhatsApp
        </button>
      </div>
    </div>
  );
}
