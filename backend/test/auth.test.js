import request from 'supertest';
import app from '../src/index.js';

describe('Auth Endpoints', () => {
  describe('POST /api/auth/user/login', () => {
    it('should return 400 for missing username', async () => {
      const res = await request(app)
        .post('/api/auth/user/login')
        .send({ password: 'testpassword' });
      
      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });

    it('should return 400 for missing password', async () => {
      const res = await request(app)
        .post('/api/auth/user/login')
        .send({ username: 'testuser' });
      
      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });

    it('should return 400 for short password', async () => {
      const res = await request(app)
        .post('/api/auth/user/login')
        .send({ username: 'testuser', password: '123' });
      
      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });

    it('should return 401 for invalid credentials', async () => {
      const res = await request(app)
        .post('/api/auth/user/login')
        .send({ username: 'nonexistent', password: 'testpassword123' });
      
      expect(res.status).toBe(401);
      expect(res.body.success).toBe(false);
    });
  });

  describe('POST /api/auth/admin/login', () => {
    it('should return 400 for missing admin_name', async () => {
      const res = await request(app)
        .post('/api/auth/admin/login')
        .send({ admin_password: 'testpassword' });
      
      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });

    it('should return 400 for missing admin_password', async () => {
      const res = await request(app)
        .post('/api/auth/admin/login')
        .send({ admin_name: 'admin' });
      
      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });

    it('should return 400 for short password', async () => {
      const res = await request(app)
        .post('/api/auth/admin/login')
        .send({ admin_name: 'admin', admin_password: '123' });
      
      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });

    it('should return 401 for invalid admin credentials', async () => {
      const res = await request(app)
        .post('/api/auth/admin/login')
        .send({ admin_name: 'nonexistent', admin_password: 'testpassword123' });
      
      expect(res.status).toBe(401);
      expect(res.body.success).toBe(false);
    });
  });
}); 