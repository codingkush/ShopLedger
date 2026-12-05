const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const store = require('../lib/store');

const expectedDatabase = {
  nextOrderId: 1001,
  nextSettlementId: 501,
  products: [],
  customers: [],
  orders: [],
  settlements: [],
  auditLog: []
};

function temporaryDirectory(t) {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'shopledger-store-'));
  t.after(function () {
    fs.rmSync(directory, { recursive: true, force: true });
  });
  return directory;
}

test('store initialization creates the empty database structure from the example', function (t) {
  const directory = temporaryDirectory(t);
  const databasePath = path.join(directory, 'db.json');
  const examplePath = path.join(directory, 'db.example.json');
  fs.copyFileSync(path.join(__dirname, '..', 'data', 'db.example.json'), examplePath);

  assert.strictEqual(store.initialize(databasePath, examplePath), true);
  assert.deepStrictEqual(JSON.parse(fs.readFileSync(databasePath, 'utf8')), expectedDatabase);
});

test('repeated initialization preserves existing database bytes', function (t) {
  const directory = temporaryDirectory(t);
  const databasePath = path.join(directory, 'db.json');
  const examplePath = path.join(directory, 'db.example.json');
  const originalBytes = Buffer.from('{"existing":"developer data","keep":true}\n', 'utf8');
  fs.copyFileSync(path.join(__dirname, '..', 'data', 'db.example.json'), examplePath);
  fs.writeFileSync(databasePath, originalBytes);

  assert.strictEqual(store.initialize(databasePath, examplePath), false);
  assert.deepStrictEqual(fs.readFileSync(databasePath), originalBytes);
  assert.strictEqual(store.initialize(databasePath, examplePath), false);
  assert.deepStrictEqual(fs.readFileSync(databasePath), originalBytes);
});

test('store initialization surfaces filesystem errors other than EEXIST', function (t) {
  const directory = temporaryDirectory(t);
  const databasePath = path.join(directory, 'db.json');
  const missingExample = path.join(directory, 'missing-example.json');

  assert.throws(function () {
    store.initialize(databasePath, missingExample);
  }, { code: 'ENOENT' });
  assert.strictEqual(fs.existsSync(databasePath), false);
});

test('importing server.js does not initialize the local database', function () {
  const serverPath = require.resolve('../server');
  const priorServerModule = require.cache[serverPath];
  const originalInitialize = store.initialize;
  let initializeCalls = 0;

  delete require.cache[serverPath];
  store.initialize = function () {
    initializeCalls++;
  };

  try {
    const app = require('../server');
    assert.strictEqual(typeof app, 'function');
    assert.strictEqual(initializeCalls, 0);
  } finally {
    store.initialize = originalInitialize;
    delete require.cache[serverPath];
    if (priorServerModule) require.cache[serverPath] = priorServerModule;
  }
});
