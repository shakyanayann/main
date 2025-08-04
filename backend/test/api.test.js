const request = require('supertest');
const express = require('express');

// You may need to adjust the path if your app is not exported directly
const app = require('../src/index');

describe('API Endpoints', () => {
  // Health
  it('GET /api/health should return status ok', async () => {
    const res = await request(app).get('/api/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  // Auth
  it('POST /api/auth/user/login should fail with wrong credentials', async () => {
    const res = await request(app)
      .post('/api/auth/user/login')
      .send({ username: 'fake', password: 'wrong' });
    expect(res.statusCode).toBe(401);
  });

  it('POST /api/auth/admin/login should fail with wrong credentials', async () => {
    const res = await request(app)
      .post('/api/auth/admin/login')
      .send({ admin_name: 'fake', admin_password: 'wrong' });
    expect(res.statusCode).toBe(401);
  });

  // Users
  it('GET /api/users should return array', async () => {
    const res = await request(app).get('/api/users');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  // Reservations
  it('GET /api/reservations should return array', async () => {
    const res = await request(app).get('/api/reservations');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  // Password reset (user)
  it('POST /api/password/user/reset should fail for fake user', async () => {
    const res = await request(app)
      .post('/api/password/user/reset')
      .send({ username: 'fake', new_password: 'test' });
    expect([404, 500]).toContain(res.statusCode);
  });

  // Password reset (admin)
  it('POST /api/password/admin/reset should fail for fake admin', async () => {
    const res = await request(app)
      .post('/api/password/admin/reset')
      .send({ admin_name: 'fake', new_password: 'test' });
    expect([404, 500]).toContain(res.statusCode);
  });

  // Single user (should 404 for non-existent)
  it('GET /api/users/99999 should 404 for non-existent user', async () => {
    const res = await request(app).get('/api/users/99999');
    expect(res.statusCode).toBe(404);
  });

  // Single reservation (should 404 for non-existent)
  it('GET /api/reservations/99999 should 404 for non-existent reservation', async () => {
    const res = await request(app).get('/api/reservations/99999');
    expect(res.statusCode).toBe(404);
  });
});
