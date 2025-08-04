import { useEffect, useState } from 'react';
import { apiRequest } from '../services/api';
import ReservationForm from '../components/ReservationForm';

export default function Reservations() {
  const [reservations, setReservations] = useState([]);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingReservation, setEditingReservation] = useState(null);

  const loadReservations = async () => {
    setIsLoading(true);
    try {
      const data = await apiRequest('/reservations');
      setReservations(data);
      setError('');
    } catch (err) {
      setError(err.data?.message || 'Failed to load reservations');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadReservations();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this reservation?')) return;
    
    try {
      await apiRequest(`/reservations/${id}`, { method: 'DELETE' });
      await loadReservations();
    } catch (err) {
      setError(err.data?.message || 'Failed to delete reservation');
    }
  };

  const handleEdit = (reservation) => {
    setEditingReservation(reservation);
    setShowForm(true);
  };

  const handleFormSuccess = () => {
    setShowForm(false);
    setEditingReservation(null);
    loadReservations();
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingReservation(null);
  };

  if (showForm) {
    return (
      <div style={{ padding: '2rem', display: 'flex', justifyContent: 'center' }}>
        <ReservationForm 
          onSuccess={handleFormSuccess}
          onCancel={handleFormCancel}
          initialData={editingReservation}
        />
      </div>
    );
  }

  return (
    <div className="reservations-page" style={{ padding: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Reservations</h2>
        <button
          onClick={() => setShowForm(true)}
          style={{
            padding: '0.75rem 1.5rem',
            background: '#0077ff',
            color: '#fff',
            border: 'none',
            borderRadius: 6,
            fontSize: '1rem',
            cursor: 'pointer'
          }}
        >
          Create New Reservation
        </button>
      </div>

      {error && (
        <div style={{ 
          color: '#dc3545', 
          background: '#f8d7da', 
          padding: '1rem', 
          borderRadius: 6, 
          marginBottom: '1rem' 
        }}>
          {error}
        </div>
      )}

      {isLoading ? (
        <div style={{ textAlign: 'center', padding: '2rem' }}>Loading reservations...</div>
      ) : (
        <div style={{ display: 'grid', gap: '1rem' }}>
          {reservations.map(reservation => (
            <div
              key={reservation.ID || reservation.id}
              style={{
                background: '#fff',
                padding: '1.5rem',
                borderRadius: 8,
                boxShadow: '0 2px 8px #0001',
                border: '1px solid #e9ecef'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <h3 style={{ margin: '0 0 0.5rem 0', color: '#0077ff' }}>
                    {reservation.name}
                  </h3>
                  <p style={{ margin: '0.25rem 0', color: '#6c757d' }}>
                    📧 {reservation.email} | 📞 {reservation.phone}
                  </p>
                  <p style={{ margin: '0.25rem 0', color: '#6c757d' }}>
                    📅 {reservation.rev_date} at {reservation.rev_time} | ⏱️ {reservation.hours} hour(s)
                  </p>
                  {reservation.address && (
                    <p style={{ margin: '0.25rem 0', color: '#6c757d' }}>
                      📍 {reservation.address}
                    </p>
                  )}
                  {reservation.price && (
                    <p style={{ margin: '0.25rem 0', fontWeight: 'bold', color: '#28a745' }}>
                      💰 ${reservation.price}
                    </p>
                  )}
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button
                    onClick={() => handleEdit(reservation)}
                    style={{
                      padding: '0.5rem 1rem',
                      background: '#ffc107',
                      color: '#212529',
                      border: 'none',
                      borderRadius: 4,
                      fontSize: '0.875rem',
                      cursor: 'pointer'
                    }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(reservation.ID || reservation.id)}
                    style={{
                      padding: '0.5rem 1rem',
                      background: '#dc3545',
                      color: '#fff',
                      border: 'none',
                      borderRadius: 4,
                      fontSize: '0.875rem',
                      cursor: 'pointer'
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
          
          {reservations.length === 0 && (
            <div style={{ 
              textAlign: 'center', 
              padding: '3rem', 
              color: '#6c757d',
              background: '#fff',
              borderRadius: 8,
              border: '1px solid #e9ecef'
            }}>
              No reservations found. Create your first reservation!
            </div>
          )}
        </div>
      )}
    </div>
  );
}
