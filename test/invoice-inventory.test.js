const test = require('node:test');
const assert = require('node:assert');

const inventory = require('../lib/inventory');
const invoice = require('../lib/invoice');
const orders = require('../lib/orders');
const reports = require('../lib/reports');

function item(id, name, hsn, price, qty) {
  return {
    id: id,
    sku: 'SKU-' + id,
    name: name,
    hsn: hsn,
    price: price,
    qty: qty
  };
}

const invoiceOrders = [
  {
    id: 1001,
    status: 'completed',
    items: [
      item(8, 'Packaged tea', '0902', 140, 2),
      item(2, 'Toor dal', '0713', 165, 2)
    ],
    coupon: '', subtotal: 610, discount: 0, tax: 66.9, total: 676.9
  },
  {
    id: 1002,
    status: 'completed',
    items: [
      item(1, 'Rice', '1006', 640, 1),
      item(4, 'Sunflower oil', '1512', 190, 2)
    ],
    coupon: 'SAVE10', subtotal: 1020, discount: 102, tax: 45.9, total: 963.9
  },
  {
    id: 1003,
    status: 'completed',
    items: [
      item(7, 'Butter', '0405', 260, 1),
      item(8, 'Packaged tea', '0902', 140, 1)
    ],
    coupon: 'FLAT50', subtotal: 400, discount: 50, tax: 49.35, total: 399.35
  },
  {
    id: 1004,
    status: 'completed',
    items: [item(5, 'Groundnut oil', '1508', 1120, 2)],
    coupon: 'SAVE10', subtotal: 2240, discount: 150, tax: 104.5, total: 2194.5
  },
  {
    id: 1005,
    status: 'completed',
    items: [
      item(1, 'Rice', '1006', 640, 1),
      item(12, 'Kokum sherbet', '2106', 180, 2)
    ],
    coupon: 'FLAT50', subtotal: 1000, discount: 50, tax: 91.96, total: 1041.96
  },
  {
    id: 1006,
    status: 'completed',
    items: [
      item(6, 'Ghee', '0405', 450, 2),
      item(9, 'Coffee', '0901', 310, 1)
    ],
    coupon: 'WELCOME', subtotal: 1210, discount: 60.5, tax: 155.61, total: 1305.11
  },
  {
    id: 1007,
    status: 'pending',
    items: [
      item(6, 'Ghee', '0405', 450, 2),
      item(4, 'Sunflower oil', '1512', 190, 2)
    ],
    coupon: '', subtotal: 1280, discount: 0, tax: 127, total: 1407
  },
  {
    id: 1008,
    status: 'completed',
    items: [
      item(8, 'Packaged tea', '0902', 140, 1),
      item(12, 'Kokum sherbet', '2106', 180, 2)
    ],
    coupon: '', subtotal: 500, discount: 0, tax: 90, total: 590
  }
];

test('Ticket 1: invoice figures and GST reconciliation match all eight ledger orders', function () {
  invoiceOrders.forEach(function (order) {
    const figures = invoice.computeInvoiceFigures(order);
    const lineTax = figures.rows.reduce(function (sum, row) { return sum + row.lineTax; }, 0);

    assert.strictEqual(figures.subtotal, order.subtotal, 'subtotal for #' + order.id);
    assert.strictEqual(figures.discount, order.discount, 'discount for #' + order.id);
    assert.strictEqual(figures.tax, order.tax, 'GST for #' + order.id);
    assert.strictEqual(figures.total, order.total, 'total for #' + order.id);
    assert.strictEqual(Math.round((lineTax + 1e-9) * 100) / 100, order.tax, 'line GST sum for #' + order.id);
    assert.strictEqual(invoice.render(order).includes('Accountant Reconciliation Notice'), false);
  });

  const reconciliation = reports.getGstReconciliation({ orders: invoiceOrders });
  assert.strictEqual(reconciliation.totalChecked, 8);
  assert.strictEqual(reconciliation.mismatchCount, 0);
});

test('Ticket 3: the exact remaining sellable unit can be purchased', function () {
  const lastGhee = { id: 6, name: 'A2 Gir Cow Ghee', stock: 1, reserved: 0 };
  const lastChilli = { id: 11, name: 'Byadgi Chilli Powder', stock: 4, reserved: 3 };

  assert.deepStrictEqual(inventory.check([lastGhee], [{ id: 6, qty: 1 }]), { ok: true });
  assert.deepStrictEqual(inventory.check([lastChilli], [{ id: 11, qty: 1 }]), { ok: true });
  assert.strictEqual(inventory.check([lastGhee], [{ id: 6, qty: 2 }]).ok, false);
});

test('Ticket 3: cancelling an order restores stock once and preserves quote reservations', function () {
  const db = {
    products: [{ id: 11, name: 'Byadgi Chilli Powder', stock: 4, reserved: 3 }],
    customers: [{ id: 1, openingBalance: 10, totalBilled: 20, totalSettled: 0 }],
    orders: [{
      id: 1007,
      status: 'pending',
      paymentMode: 'khata',
      customerId: 1,
      total: 20,
      items: [{ id: 11, sku: 'SPC-001', name: 'Byadgi Chilli Powder', price: 220, qty: 1 }]
    }]
  };

  const result = orders.cancel(db, 1007, 'Ticket 3 regression test');

  assert.strictEqual(result.ok, true);
  assert.strictEqual(result.order.status, 'cancelled');
  assert.strictEqual(db.products[0].stock, 5);
  assert.strictEqual(db.products[0].reserved, 3);
  assert.strictEqual(db.customers[0].totalBilled, 0);
  assert.strictEqual(db.customers[0].balance, 10);

  const repeated = orders.cancel(db, 1007, 'Repeated cancellation');
  assert.strictEqual(repeated.ok, false);
  assert.strictEqual(db.products[0].stock, 5);
});
