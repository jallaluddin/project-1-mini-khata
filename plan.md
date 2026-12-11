# plan.md: HOW we will build it

## Files
- `index.html`: The user interface structure (forms for adding customer, udhaar, payment, and customer list/balance display). No logic.
- `logic.js`: Pure business logic only. Factory function `createKhata(savedData)`. No DOM or localStorage access.
- `ui.js`: DOM manipulation, event listeners, form handling, and reading/writing `localStorage`. Glues `logic.js` to `index.html`.
- `tests.html` / `tests.js` / `test-tool.js`: Testing harness and test suite (do not modify starter tests T1-T8).

## Data
We store a single JSON-serializable object representing the khata state.
Example shape:
```json

{
  "customers": [
    {
      "name": "Ahmed",
      "phone": "0300-1",
      "limit": 5000,
      "transactions": [
        { "type": "udhaar", "amount": 1500, "date": "2026-12-01" },
        { "type": "payment", "amount": 500, "date": "2026-12-02" }
      ]
    }
  ]
}
```
Validation on load: If `savedData` is invalid or missing `customers`, safely fallback to `{ customers: [] }`.

## Functions
Which function follows which rule?
- `createKhata(savedData)`: Initializes state from savedData or empty state safely.
- `addCustomer({ name, phone, limit })`:
  - R1: Validates name (string, non-empty), phone (string, unique), limit (integer > 0).
  - R6: Returns `{ ok: true }` or `{ ok: false, error: "clear message" }`.
- `addUdhaar(phone, amount, date)`:
  - R1: Customer must exist.
  - R2: Amount must be an integer > 0.
  - R4: Balance + amount <= customer.limit.
  - R6: Returns `{ ok: true }` or `{ ok: false, error: "clear message" }`.
- `addPayment(phone, amount, date)`:
  - R1: Customer must exist.
  - R2: Amount must be an integer > 0.
  - R5: Amount <= current balance.
  - R6: Returns `{ ok: true }` or `{ ok: false, error: "clear message" }`.
- `getBalance(phone)`:
  - R3: Calculates all udhaar minus all payments for the specific customer.
- `getData()`:
  - Returns the serializable data object to save in localStorage (R7).

## How we will test
1. Open `tests.html` in browser to run automated tests (T1 to T8).
2. Write additional tests (T9+) for edge cases (empty inputs, non-integer amounts, nonexistent customer lookups).
3. Manual testing on `index.html`:
   - Adding customers and checking unique phone validation.
   - Adding valid and invalid udhaar/payments.
   - Verifying error messages appear on UI without page reload.
   - Refreshing page to verify localStorage persistence (R7).
