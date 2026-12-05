# ShopLedger

## Install and run

Use a supported Node.js installation, then run:

```sh
npm ci
npm start
```

The server listens on `http://localhost:3000` by default. Set `PORT` to use another port. Node.js does not load `.env` files by itself; set environment variables in your shell or hosting environment before starting the app.

## Configuration and admin export

Copy `.env.example` as a reference for the required variable names, then set the values privately in your shell or deployment environment. Do not commit a populated `.env` file. `SHOPLEDGER_ADMIN_KEY` must be set to a long, private random value to enable `/api/admin/export`; send it only in the `X-Admin-Key` request header, never in a URL. When it is missing, the endpoint denies all requests. Shop name, tagline, address, phone, GSTIN, state code, and invoice jurisdiction are also read from environment variables and default to blank, so add authorized business details before producing invoices.

PowerShell example:

```powershell
$env:SHOPLEDGER_ADMIN_KEY = 'set-a-private-random-value'
$env:SHOP_NAME = 'Your shop name'
npm start
```

On macOS/Linux, use `export SHOPLEDGER_ADMIN_KEY='set-a-private-random-value'` and set the shop variables the same way before `npm start`.

## Local database

On its first direct startup, ShopLedger creates `data/db.json` from the empty `data/db.example.json` template. This local file is ignored by Git and stores the products, orders, customers, settlements, and audit log for that checkout. Existing `data/db.json` files are preserved and are never replaced by startup initialization. The initial database is empty; add local data before using POS and Khata workflows.

Run the test suite with `npm test`. Tests use in-memory fixtures or temporary files and do not read or write the local database.
