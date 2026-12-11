# spec.md: WHAT we are building

## Goal
A simple web page for a small-shop owner in Karachi to track customer credit (udhaar) and payments, replacing a paper khata. The page shows who owes how much and persists data across refreshes.

## Features
- Add a customer (name, phone, udhaar limit)
- Add udhaar for a customer
- Receive a payment from a customer
- Show every customer with their current balance

## Rules
- R1: A customer needs a name, a phone number and an udhaar limit (whole rupees, above 0). Two customers cannot have the same phone number.
- R2: Udhaar and payment amounts are whole rupees, more than 0.
- R3: Balance = all udhaar minus all payments. Each customer has a separate balance.
- R4: New udhaar cannot take the balance above the limit. Exactly at the limit is allowed.
- R5: A payment cannot be more than the balance.
- R6: If something is refused, nothing changes and the page shows a clear message.
- R7: The data is still there after refreshing the page.

## Edge cases
(What can go wrong? What should the app do then?)
- Duplicate phone number → reject with clear error, no state change
- Missing or malformed input fields (name, phone, limit, amount, date) → reject with clear error
- Zero, negative, or non-integer amounts/limits → reject (R2)
- Amount exceeding JavaScript safe integer range → reject or handle safely
- Invalid date format or impossible date (e.g., "2026-02-30") → reject with clear error
- Udhaar that would exceed the limit → reject, balance unchanged (R4, R6)
- Payment exceeding current balance → reject, balance unchanged (R5, R6)
- localStorage unavailable (private mode), full (quota exceeded), or corrupted → show clear error, do not crash
- createKhata(savedData) receives malformed JSON (missing fields, wrong structure) → validate, fall back to empty state, no throw
- Cross-customer isolation bug → udhaar/payment applied to wrong phone; must not happen
- logic.js accidentally touching localStorage or DOM → must remain pure
- Multiple tabs modifying data concurrently → last write wins (acceptable limitation), but no data corruption
- Amount passed as string (e.g., "500") → coerce or reject, but never produce wrong arithmetic
- UI fails to display error message returned from logic → must surface it

## Not included
(What are we NOT building?)
- Login / authentication
- Online payment integration
- SMS / notifications
- Customer deletion or editing
- Multi-user / multi-shop support
- Reports, exports, or search/filter
- Server/backend – purely client-side with localStorage

## Change log
- Version 1: first version