# tasks.md: small steps in order

Write 5 to 8 tasks. Each one needs its rule numbers and a check.

- [ ] Task 1 (R1, R6): Implement customer management in `logic.js` (`createKhata` setup, `addCustomer` validation for name, unique phone, and limit > 0). Check: Run T3 in tests.html (duplicate phone refused) and verify empty/invalid limits are rejected.
- [ ] Task 2 (R2, R3, R4, R6): Implement `addUdhaar` and `getBalance` in `logic.js` (amount > 0, limit check, calculate balance). Check: Run T1, T4, T5, T6, T8 in tests.html and confirm balance updates or rejects properly.
- [ ] Task 3 (R2, R3, R5, R6): Implement `addPayment` in `logic.js` (amount > 0, cannot exceed balance). Check: Run T2, T7 in tests.html and verify payment reduces balance and overpayment is rejected.
- [ ] Task 4 (R7): Implement `getData` and state hydration in `createKhata(savedData)`. Check: Instantiate `createKhata`, perform transactions, call `getData()`, pass output into a second `createKhata`, and check balances match.
- [ ] Task 5 (R1-R6): Add custom unit tests T9+ to `tests.js` covering edge cases (invalid inputs, malformed savedData, missing fields). Check: All tests pass in tests.html with 0 failures.
- [ ] Task 6 (R1-R6): Build `index.html` UI structure (customer list, add customer form, add udhaar form, add payment form, error/message display area). Check: Open index.html in browser, ensure all forms and elements render cleanly.
- [ ] Task 7 (R1-R7): Create `ui.js` to wire DOM events to `logic.js` and implement `localStorage` persistence. Check: Refresh browser page and verify customers and balances persist; verify errors show in the message area.
