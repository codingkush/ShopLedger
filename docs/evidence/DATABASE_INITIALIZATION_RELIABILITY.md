# Additional Engineering Improvement — First-Run Database Initialization

This is additional reliability work. It is separate from, and is not a fourth workshop ticket alongside, Tickets 1–3.

## Why initialization was needed

`data/db.json` is the local JSON persistence file and is excluded by `.gitignore`. A fresh checkout therefore has no local database. `server.js` previously began listening without reading the database; the first route that called `store.read()` then failed because `fs.readFileSync` could not find the file. `ensureStructure()` cannot help with an absent file because it runs only after a successful read and JSON parse.

## Empty example and safe copy

`data/db.example.json` contains only the empty collections and default ID counters required by the store: products, customers, orders, settlements, and audit log are empty. It contains no copied database records, customer details, transaction history, or credentials. Committing this template also ensures the `data/` directory exists in a checkout.

`lib/store.js` exports `initialize(dbFilePath, exampleFilePath)`. It defaults to the application paths and uses `fs.copyFileSync` with `fs.constants.COPYFILE_EXCL`. A successful copy creates the local file; `EEXIST` is a successful no-op, preserving an existing developer database byte-for-byte; all other filesystem errors are rethrown. Optional paths let tests use isolated temporary files.

`server.js` calls the initializer only inside its `require.main === module` startup branch and before `app.listen`. Importing the app in tests therefore does not create or initialize the real local database.

## Tests and preservation

`test/store.test.js` covers:

- Initial creation with the expected empty structure.
- Repeated initialization against an existing file, checking its bytes remain unchanged.
- Surfacing a non-`EEXIST` filesystem error.
- Importing `server.js` without calling the initializer.

The tests use temporary directories for all file writes. The existing local `data/db.json` was preserved; the test suite does not read or write it. No database contents are included in this report.

The current `node --test` and `npm test` runs each passed all 16 tests, including the four initialization tests. The initializer does not repair an existing malformed JSON file; it deliberately leaves any existing file untouched so startup will expose that problem instead of silently replacing user data.
