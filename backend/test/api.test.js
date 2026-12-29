import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import app from '../src/app.js';

describe('public API and access control', () => {
  it('returns a health response', async () => {
    const response = await request(app).get('/api/health');
    assert.equal(response.status, 200);
    assert.deepEqual(response.body.data, { status: 'ok' });
  });

  it('blocks unauthenticated dashboard access', async () => {
    const response = await request(app).get('/api/admin/dashboard');
    assert.equal(response.status, 401);
  });

  it('rejects invalid booking submissions', async () => {
    const response = await request(app).post('/api/bookings').send({ customerName: 'A' });
    assert.equal(response.status, 400);
    assert.equal(response.body.success, false);
    assert.equal(response.body.message, 'Validation failed');
  });
});
