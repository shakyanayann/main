import request from 'supertest';
import app from '../src/index.js';

describe('Reservation Endpoints', () => {
  describe('GET /api/reservations', () => {
    it('should return 401 without authentication', async () => {
      const res = await request(app).get('/api/reservations');
      expect(res.status).toBe(401);
    });
  });

  describe('POST /api/reservations', () => {
    it('should return 400 for missing required fields', async () => {
      const res = await request(app)
        .post('/api/reservations')
        .send({ name: 'Test User' });
      
      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });

    it('should return 400 for invalid email', async () => {
      const res = await request(app)
        .post('/api/reservations')
        .send({
          name: 'Test User',
          email: 'invalid-email',
          phone: '1234567890',
          rev_date: '2024-01-01',
          rev_time: '10:00',
          hours: 2,
          price: 50
        });
      
      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });

    it('should return 400 for invalid hours', async () => {
      const res = await request(app)
        .post('/api/reservations')
        .send({
          name: 'Test User',
          email: 'test@example.com',
          phone: '1234567890',
          rev_date: '2024-01-01',
          rev_time: '10:00',
          hours: 25,
          price: 50
        });
      
      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });

    it('should return 400 for negative price', async () => {
      const res = await request(app)
        .post('/api/reservations')
        .send({
          name: 'Test User',
          email: 'test@example.com',
          phone: '1234567890',
          rev_date: '2024-01-01',
          rev_time: '10:00',
          hours: 2,
          price: -10
        });
      
      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });
  });

  describe('PUT /api/reservations/:id', () => {
    it('should return 400 for invalid data', async () => {
      const res = await request(app)
        .put('/api/reservations/1')
        .send({
          name: '',
          email: 'invalid-email',
          phone: '1234567890',
          rev_date: '2024-01-01',
          rev_time: '10:00',
          hours: 0,
          price: -5
        });
      
      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });
  });
}); 