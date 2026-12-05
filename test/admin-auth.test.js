const test = require('node:test');
const assert = require('node:assert');

const store = require('../lib/store');
const configPath = require.resolve('../config');
const reportsPath = require.resolve('../routes/reports');

function loadReportsWithAdminKey(value) {
  const previousValue = process.env.SHOPLEDGER_ADMIN_KEY;
  if (value === undefined) delete process.env.SHOPLEDGER_ADMIN_KEY;
  else process.env.SHOPLEDGER_ADMIN_KEY = value;

  delete require.cache[reportsPath];
  delete require.cache[configPath];
  const router = require('../routes/reports');

  return function restore() {
    delete require.cache[reportsPath];
    delete require.cache[configPath];
    if (previousValue === undefined) delete process.env.SHOPLEDGER_ADMIN_KEY;
    else process.env.SHOPLEDGER_ADMIN_KEY = previousValue;
  };
}

function getAdminExportHandler() {
  const router = require('../routes/reports');
  const layer = router.stack.find(function (item) {
    return item.route && item.route.path === '/admin/export';
  });
  assert.ok(layer, 'admin export route should be registered');
  return layer.route.stack[0].handle;
}

function invoke(handler, headers, query) {
  const result = {};
  handler({
    query: query || {},
    get: function (name) { return headers && headers[name.toLowerCase()]; }
  }, {
    sendStatus: function (statusCode) {
      result.statusCode = statusCode;
      return this;
    },
    json: function (body) {
      result.statusCode = 200;
      result.body = body;
      return this;
    }
  });
  return result;
}

test('admin export denies requests when no admin key is configured', function (t) {
  const restore = loadReportsWithAdminKey(undefined);
  const originalRead = store.read;
  store.read = function () { throw new Error('unauthorized request reached storage'); };
  t.after(function () {
    store.read = originalRead;
    restore();
  });

  const handler = getAdminExportHandler();
  assert.strictEqual(invoke(handler).statusCode, 403);
  assert.strictEqual(invoke(handler, {}, { key: '' }).statusCode, 403);
  assert.strictEqual(invoke(handler, {}, { key: 'anything' }).statusCode, 403);
});

test('admin export denies requests when the configured key is blank', function (t) {
  const restore = loadReportsWithAdminKey('   ');
  const originalRead = store.read;
  store.read = function () { throw new Error('unauthorized request reached storage'); };
  t.after(function () {
    store.read = originalRead;
    restore();
  });

  const handler = getAdminExportHandler();
  assert.strictEqual(invoke(handler, { 'x-admin-key': '   ' }).statusCode, 403);
});

test('admin export accepts the configured header and rejects other credential locations', function (t) {
  const restore = loadReportsWithAdminKey('test-only-admin-key');
  const originalRead = store.read;
  store.read = function () { return { orders: [], customers: [] }; };
  t.after(function () {
    store.read = originalRead;
    restore();
  });

  const handler = getAdminExportHandler();
  const wrongHeader = invoke(handler, { 'x-admin-key': 'wrong' });
  const missingHeader = invoke(handler);
  const queryOnly = invoke(handler, {}, { key: 'test-only-admin-key' });
  assert.strictEqual(wrongHeader.statusCode, 403);
  assert.strictEqual(missingHeader.statusCode, 403);
  assert.strictEqual(queryOnly.statusCode, 403);

  const allowed = invoke(handler, { 'x-admin-key': 'test-only-admin-key' });
  assert.strictEqual(allowed.statusCode, 200);
  assert.deepStrictEqual(allowed.body, { orders: [], customers: [] });
  assert.strictEqual(JSON.stringify([wrongHeader, missingHeader, queryOnly, allowed]).includes('test-only-admin-key'), false);
});
