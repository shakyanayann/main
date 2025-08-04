import { useState, useEffect } from 'react';
import { apiRequest } from '../services/api';

export default function ReservationForm({ onSuccess, onCancel, initialData = null }) {
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    email: '',
    phone: '',
    rev_date: '',
    rev_time: '',
    hours: 1,
    price: 0
  });

  // Initialize form with data if editing
  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        address: initialData.address || '',
        email: initialData.email || '',
        phone: initialData.phone || '',
        rev_date: initialData.rev_date || '',
        rev_time: initialData.rev_time || '',
        hours: initialData.hours || 1,
        price: initialData.price || 0
      });
    }
  }, [initialData]);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Valid email is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    if (!formData.rev_date) newErrors.rev_date = 'Date is required';
    if (!formData.rev_time) newErrors.rev_time = 'Time is required';
    if (formData.hours < 1 || formData.hours > 24) newErrors.hours = 'Hours must be between 1 and 24';
    if (formData.price < 0) newErrors.price = 'Price must be positive';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsLoading(true);
    try {
      const url = initialData 
        ? `/reservations/${initialData.ID || initialData.id}`
        : '/reservations';
      const method = initialData ? 'PUT' : 'POST';
      
      await apiRequest(url, {
        method,
        body: JSON.stringify(formData),
      });
      onSuccess();
      if (!initialData) {
        setFormData({
          name: '',
          address: '',
          email: '',
          phone: '',
          rev_date: '',
          rev_time: '',
          hours: 1,
          price: 0
        });
      }
    } catch (err) {
      setErrors({ submit: err.data?.message || `Failed to ${initialData ? 'update' : 'create'} reservation` });
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <div style={{ background: '#fff', padding: '2rem', borderRadius: 12, boxShadow: '0 2px 16px #0002', maxWidth: 500, width: '100%' }}>
      <h3 style={{ marginBottom: '1.5rem', color: '#0077ff' }}>
        {initialData ? 'Edit Reservation' : 'Create New Reservation'}
      </h3>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            style={{ 
              padding: '0.75rem', 
              border: `1px solid ${errors.name ? '#dc3545' : '#ccc'}`, 
              borderRadius: 6, 
              fontSize: '1rem',
              width: '100%'
            }}
          />
          {errors.name && <div style={{ color: '#dc3545', fontSize: '0.875rem', marginTop: '0.25rem' }}>{errors.name}</div>}
        </div>

        <div>
          <input
            type="text"
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
            style={{ padding: '0.75rem', border: '1px solid #ccc', borderRadius: 6, fontSize: '1rem', width: '100%' }}
          />
        </div>

        <div>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            style={{ 
              padding: '0.75rem', 
              border: `1px solid ${errors.email ? '#dc3545' : '#ccc'}`, 
              borderRadius: 6, 
              fontSize: '1rem',
              width: '100%'
            }}
          />
          {errors.email && <div style={{ color: '#dc3545', fontSize: '0.875rem', marginTop: '0.25rem' }}>{errors.email}</div>}
        </div>

        <div>
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            style={{ 
              padding: '0.75rem', 
              border: `1px solid ${errors.phone ? '#dc3545' : '#ccc'}`, 
              borderRadius: 6, 
              fontSize: '1rem',
              width: '100%'
            }}
          />
          {errors.phone && <div style={{ color: '#dc3545', fontSize: '0.875rem', marginTop: '0.25rem' }}>{errors.phone}</div>}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div>
            <input
              type="date"
              name="rev_date"
              value={formData.rev_date}
              onChange={handleChange}
              style={{ 
                padding: '0.75rem', 
                border: `1px solid ${errors.rev_date ? '#dc3545' : '#ccc'}`, 
                borderRadius: 6, 
                fontSize: '1rem',
                width: '100%'
              }}
            />
            {errors.rev_date && <div style={{ color: '#dc3545', fontSize: '0.875rem', marginTop: '0.25rem' }}>{errors.rev_date}</div>}
          </div>

          <div>
            <input
              type="time"
              name="rev_time"
              value={formData.rev_time}
              onChange={handleChange}
              style={{ 
                padding: '0.75rem', 
                border: `1px solid ${errors.rev_time ? '#dc3545' : '#ccc'}`, 
                borderRadius: 6, 
                fontSize: '1rem',
                width: '100%'
              }}
            />
            {errors.rev_time && <div style={{ color: '#dc3545', fontSize: '0.875rem', marginTop: '0.25rem' }}>{errors.rev_time}</div>}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div>
            <input
              type="number"
              name="hours"
              placeholder="Hours"
              min="1"
              max="24"
              value={formData.hours}
              onChange={handleChange}
              style={{ 
                padding: '0.75rem', 
                border: `1px solid ${errors.hours ? '#dc3545' : '#ccc'}`, 
                borderRadius: 6, 
                fontSize: '1rem',
                width: '100%'
              }}
            />
            {errors.hours && <div style={{ color: '#dc3545', fontSize: '0.875rem', marginTop: '0.25rem' }}>{errors.hours}</div>}
          </div>

          <div>
            <input
              type="number"
              name="price"
              placeholder="Price"
              min="0"
              step="0.01"
              value={formData.price}
              onChange={handleChange}
              style={{ 
                padding: '0.75rem', 
                border: `1px solid ${errors.price ? '#dc3545' : '#ccc'}`, 
                borderRadius: 6, 
                fontSize: '1rem',
                width: '100%'
              }}
            />
            {errors.price && <div style={{ color: '#dc3545', fontSize: '0.875rem', marginTop: '0.25rem' }}>{errors.price}</div>}
          </div>
        </div>

        {errors.submit && <div style={{ color: '#dc3545', textAlign: 'center' }}>{errors.submit}</div>}

        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
          <button
            type="button"
            onClick={onCancel}
            style={{ 
              padding: '0.75rem 1.5rem', 
              background: '#6c757d', 
              color: '#fff', 
              border: 'none', 
              borderRadius: 6, 
              fontSize: '1rem',
              cursor: 'pointer',
              flex: 1
            }}
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isLoading}
            style={{ 
              padding: '0.75rem 1.5rem', 
              background: isLoading ? '#6c757d' : '#0077ff', 
              color: '#fff', 
              border: 'none', 
              borderRadius: 6, 
              fontSize: '1rem',
              cursor: isLoading ? 'not-allowed' : 'pointer',
              flex: 1
            }}
          >
            {isLoading ? (initialData ? 'Updating...' : 'Creating...') : (initialData ? 'Update Reservation' : 'Create Reservation')}
          </button>
        </div>
      </form>
    </div>
  );
} 