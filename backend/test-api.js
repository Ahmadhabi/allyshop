/**
 * ALLYSHOP Backend API Automated Verification Test
 */
const request = require('supertest');
const app = require('./server');

async function runTests() {
  console.log('\n========================================');
  console.log('🧪 RUNNING ALLYSHOP BACKEND API TESTS');
  console.log('========================================\n');

  let passed = 0;
  let failed = 0;

  // Test 1: Root endpoint
  try {
    const res = await request(app).get('/');
    if (res.statusCode === 200 && res.body.success === true && res.body.documentation) {
      console.log('✅ Test 1 Passed: GET / (API Info & Documentation)');
      passed++;
    } else {
      console.error('❌ Test 1 Failed: Unexpected response from GET /', res.body);
      failed++;
    }
  } catch (err) {
    console.error('❌ Test 1 Failed with error:', err.message);
    failed++;
  }

  // Test 2: Health Check
  try {
    const res = await request(app).get('/api/health');
    if (res.statusCode === 200 && res.body.status === 'healthy') {
      console.log('✅ Test 2 Passed: GET /api/health (Health check)');
      passed++;
    } else {
      console.error('❌ Test 2 Failed: Unexpected response from GET /api/health', res.body);
      failed++;
    }
  } catch (err) {
    console.error('❌ Test 2 Failed with error:', err.message);
    failed++;
  }

  // Test 3: Auth Validation on Register (Missing fields)
  try {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ email: 'test@example.com' }); // Missing name and password

    if (res.statusCode === 400 && res.body.success === false) {
      console.log('✅ Test 3 Passed: POST /api/auth/register (Validation prevents incomplete data)');
      passed++;
    } else {
      console.error('❌ Test 3 Failed: Should reject incomplete registration', res.body);
      failed++;
    }
  } catch (err) {
    console.error('❌ Test 3 Failed with error:', err.message);
    failed++;
  }

  // Test 4: Auth Protection on Protected Routes without Token
  try {
    const res = await request(app).get('/api/auth/profile');
    if (res.statusCode === 401 && res.body.success === false) {
      console.log('✅ Test 4 Passed: GET /api/auth/profile (JWT Protected Route blocks unauthorized requests)');
      passed++;
    } else {
      console.error('❌ Test 4 Failed: Profile should be protected', res.body);
      failed++;
    }
  } catch (err) {
    console.error('❌ Test 4 Failed with error:', err.message);
    failed++;
  }

  // Test 5: Order Validation (Missing customer info)
  try {
    const res = await request(app)
      .post('/api/orders')
      .send({
        customer: { name: 'Test' }, // Missing phone, address, items
      });

    if (res.statusCode === 400 && res.body.success === false) {
      console.log('✅ Test 5 Passed: POST /api/orders (Validation checks required customer fields)');
      passed++;
    } else {
      console.error('❌ Test 5 Failed: Should reject incomplete order data', res.body);
      failed++;
    }
  } catch (err) {
    console.error('❌ Test 5 Failed with error:', err.message);
    failed++;
  }

  // Test 6: 404 Route Handler
  try {
    const res = await request(app).get('/api/unknown-endpoint-xyz');
    if (res.statusCode === 404 && res.body.success === false) {
      console.log('✅ Test 6 Passed: 404 Error Handler returns standard JSON error');
      passed++;
    } else {
      console.error('❌ Test 6 Failed: 404 handler did not respond as expected', res.body);
      failed++;
    }
  } catch (err) {
    console.error('❌ Test 6 Failed with error:', err.message);
    failed++;
  }

  console.log('\n========================================');
  console.log(`📊 Test Summary: ${passed} Passed, ${failed} Failed`);
  console.log('========================================\n');

  process.exit(failed > 0 ? 1 : 0);
}

runTests();
