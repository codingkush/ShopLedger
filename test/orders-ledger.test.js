const test = require('node:test');
const assert = require('node:assert');

const orders = require('../lib/orders');
const dates = require('../lib/dates');
const ledger = require('../lib/ledger');

function orderDb() {
  return {
    orders: [
      { id: 1, date: '15/03/2022' },
      { id: 2, date: '30/01/2022' },
      { id: 3, date: '28/12/2021' }
    ]
  };
}

function customerDb() {
  return {
    customers: [{
      id: 7,
      name: 'Test Customer',
      openingBalance: 232.01,
      totalBilled: 2200,
      totalSettled: 1200,
      balance: 1232.01
    }],
    settlements: [],
    nextSettlementId: 501
  };
}

function orderDates(result) {
  return result.map(function (order) { return order.date; });
}

test('FIXED BEHAVIOUR: order history is sorted newest first by calendar date', function () {
  assert.deepStrictEqual(orderDates(orders.list(orderDb())), [
    '15/03/2022',
    '30/01/2022',
    '28/12/2021'
  ]);
});

test('FIXED BEHAVIOUR: picker from and to filters use calendar date boundaries', function () {
  const db = orderDb();

  assert.deepStrictEqual(orderDates(orders.list(db, { from: '2022-02-01' })), [
    '15/03/2022'
  ]);
  assert.deepStrictEqual(orderDates(orders.list(db, { to: '2022-01-31' })), [
    '30/01/2022',
    '28/12/2021'
  ]);
});

test('CURRENT BEHAVIOUR: normalizeDateKey changes picker dates to DD/MM/YYYY strings', function () {
  assert.strictEqual(dates.normalizeDateKey('2022-03-15'), '15/03/2022');
  assert.strictEqual(dates.normalizeDateKey(' 15/03/2022 '), '15/03/2022');
  assert.strictEqual(dates.normalizeDateKey(''), '');
});

test('CURRENT BEHAVIOUR: numeric settlement reduces the test customer balance by the numeric amount', function () {
  const db = customerDb();
  const result = ledger.recordSettlement(db, 7, 500, 'upi', 'test');

  assert.strictEqual(result.ok, true);
  assert.strictEqual(result.customer.totalSettled, 1700);
  assert.strictEqual(result.customer.balance, 732.01);
  assert.strictEqual(result.settlement.amount, 500);
});

test('FIXED BEHAVIOUR: string settlement is treated as a number and updates the test customer balance', function () {
  const db = customerDb();
  const result = ledger.recordSettlement(db, 7, '500', 'upi', 'test');

  assert.strictEqual(result.ok, true);
  assert.strictEqual(result.customer.totalSettled, 1700);
  assert.strictEqual(result.customer.balance, 732.01);
  assert.strictEqual(result.settlement.amount, 500);
});

test('FIXED BEHAVIOUR: invalid settlement amounts are rejected without changing customer', function () {
  for (const amount of [0, -500]) {
    const db = customerDb();
    const result = ledger.recordSettlement(db, 7, amount, 'upi', 'test');

    assert.strictEqual(result.ok, false);
    assert.strictEqual(db.customers[0].totalSettled, 1200);
    assert.strictEqual(db.customers[0].balance, 1232.01);
    assert.strictEqual(db.settlements.length, 0);
    assert.strictEqual(db.nextSettlementId, 501);
  }

  const db = customerDb();
  const result = ledger.recordSettlement(db, 7, 'not-a-number', 'upi', 'test');

  assert.strictEqual(result.ok, false);
  assert.strictEqual(db.customers[0].totalSettled, 1200);
  assert.strictEqual(db.customers[0].balance, 1232.01);
  assert.strictEqual(db.settlements.length, 0);
  assert.strictEqual(db.nextSettlementId, 501);
});
