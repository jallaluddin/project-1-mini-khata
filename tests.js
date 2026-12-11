// The 8 given tests. Do not change them. Add your own at the bottom.
function shop() { const k = createKhata(); accepted(k.addCustomer({ name: "Ahmed", phone: "0300-1", limit: 5000 }), "Add customer"); return k; }

test("T1 (R3) Udhaar of 1,500 makes the balance 1,500", () => {
  const k = shop(); accepted(k.addUdhaar("0300-1", 1500, "2026-12-01")); equal(k.getBalance("0300-1"), 1500, "Balance");
});
test("T2 (R3) Payment of 500 makes the balance 1,000", () => {
  const k = shop(); k.addUdhaar("0300-1", 1500, "2026-12-01"); accepted(k.addPayment("0300-1", 500, "2026-12-02")); equal(k.getBalance("0300-1"), 1000, "Balance");
});
test("T3 (R1) The same phone number twice is refused", () => {
  const k = shop(); refused(k.addCustomer({ name: "Sara", phone: "0300-1", limit: 3000 }), "Second customer");
});
test("T4 (R2) Amounts of 0 and -100 are refused", () => {
  const k = shop(); refused(k.addUdhaar("0300-1", 0, "2026-12-01"), "Amount 0"); refused(k.addUdhaar("0300-1", -100, "2026-12-01"), "Amount -100"); equal(k.getBalance("0300-1"), 0, "Balance");
});
test("T5 (R4) Udhaar exactly up to the limit is accepted", () => {
  const k = shop(); k.addUdhaar("0300-1", 4000, "2026-12-01"); accepted(k.addUdhaar("0300-1", 1000, "2026-12-02")); equal(k.getBalance("0300-1"), 5000, "Balance");
});
test("T6 (R4, R6) Rs 1 above the limit is refused and the balance stays the same", () => {
  const k = shop(); k.addUdhaar("0300-1", 5000, "2026-12-01"); refused(k.addUdhaar("0300-1", 1, "2026-12-02")); equal(k.getBalance("0300-1"), 5000, "Balance");
});
test("T7 (R5) A payment bigger than the balance is refused", () => {
  const k = shop(); k.addUdhaar("0300-1", 1000, "2026-12-01"); refused(k.addPayment("0300-1", 1001, "2026-12-02")); equal(k.getBalance("0300-1"), 1000, "Balance");
});
test("T8 (R3) Two customers have separate balances", () => {
  const k = shop(); accepted(k.addCustomer({ name: "Sara", phone: "0300-2", limit: 3000 })); k.addUdhaar("0300-1", 700, "2026-12-01"); k.addUdhaar("0300-2", 200, "2026-12-01");
  equal(k.getBalance("0300-1"), 700, "Ahmed"); equal(k.getBalance("0300-2"), 200, "Sara");
});

// MY TESTS (write these after the client change)
test("T9 (R1) Missing name is refused", () => {
  const k = createKhata(); refused(k.addCustomer({ phone: "0300-1", limit: 1000 }), "Missing name");
});
test("T10 (R1) Missing phone is refused", () => {
  const k = createKhata(); refused(k.addCustomer({ name: "Ahmed", limit: 1000 }), "Missing phone");
});
test("T11 (R1) Missing limit is refused", () => {
  const k = createKhata(); refused(k.addCustomer({ name: "Ahmed", phone: "0300-1" }), "Missing limit");
});
test("T12 (R1) Limit zero is refused", () => {
  const k = createKhata(); refused(k.addCustomer({ name: "Ahmed", phone: "0300-1", limit: 0 }), "Limit zero");
});
test("T13 (R1) Limit negative is refused", () => {
  const k = createKhata(); refused(k.addCustomer({ name: "Ahmed", phone: "0300-1", limit: -100 }), "Limit negative");
});
test("T14 (R1) Limit non-integer is refused", () => {
  const k = createKhata(); refused(k.addCustomer({ name: "Ahmed", phone: "0300-1", limit: 100.5 }), "Limit non-integer");
});
test("T15 (R1) Name as empty string is refused", () => {
  const k = createKhata(); refused(k.addCustomer({ name: "", phone: "0300-1", limit: 1000 }), "Empty name");
});
test("T16 (R1) Phone as empty string is refused", () => {
  const k = createKhata(); refused(k.addCustomer({ name: "Ahmed", phone: "", limit: 1000 }), "Empty phone");
});
test("T17 (R2) Udhaar amount as string is refused", () => {
  const k = shop(); refused(k.addUdhaar("0300-1", "500", "2026-12-01"), "String amount");
});
test("T18 (R2) Payment amount as string is refused", () => {
  const k = shop(); k.addUdhaar("0300-1", 1000, "2026-12-01"); refused(k.addPayment("0300-1", "500", "2026-12-02"), "String payment");
});
test("T19 (R2) Udhaar amount zero is refused", () => {
  const k = shop(); refused(k.addUdhaar("0300-1", 0, "2026-12-01"), "Udhaar zero");
});
test("T20 (R2) Payment amount zero is refused", () => {
  const k = shop(); k.addUdhaar("0300-1", 1000, "2026-12-01"); refused(k.addPayment("0300-1", 0, "2026-12-02"), "Payment zero");
});
test("T21 (R2) Udhaar amount negative is refused", () => {
  const k = shop(); refused(k.addUdhaar("0300-1", -500, "2026-12-01"), "Udhaar negative");
});
test("T22 (R2) Payment amount negative is refused", () => {
  const k = shop(); k.addUdhaar("0300-1", 1000, "2026-12-01"); refused(k.addPayment("0300-1", -500, "2026-12-02"), "Payment negative");
});
test("T23 (R1) Udhaar for non-existent customer is refused", () => {
  const k = shop(); refused(k.addUdhaar("99999", 500, "2026-12-01"), "Non-existent customer udhaar");
});
test("T24 (R1) Payment for non-existent customer is refused", () => {
  const k = shop(); refused(k.addPayment("99999", 500, "2026-12-01"), "Non-existent customer payment");
});
test("T25 (R1) getBalance for non-existent customer returns 0", () => {
  const k = shop(); equal(k.getBalance("99999"), 0, "Non-existent balance");
});
test("T26 (R6) Missing date in udhaar is refused", () => {
  const k = shop(); refused(k.addUdhaar("0300-1", 500, ""), "Missing date udhaar");
});
test("T27 (R6) Missing date in payment is refused", () => {
  const k = shop(); k.addUdhaar("0300-1", 1000, "2026-12-01"); refused(k.addPayment("0300-1", 500, ""), "Missing date payment");
});
test("T28 (R7) createKhata with null savedData starts empty", () => {
  const k = createKhata(null); equal(k.getData().customers.length, 0, "Null savedData");
});
test("T29 (R7) createKhata with invalid savedData starts empty", () => {
  const k = createKhata({ customers: "not an array" }); equal(k.getData().customers.length, 0, "Invalid savedData");
});
test("T30 (R7) createKhata with missing transactions array works", () => {
  const saved = { customers: [{ name: "Ahmed", phone: "0300-1", limit: 5000 }] };
  const k = createKhata(saved); equal(k.getBalance("0300-1"), 0, "Missing transactions");
});
test("T31 (R7) createKhata restores balances correctly", () => {
  const k1 = createKhata();
  k1.addCustomer({ name: "Ahmed", phone: "0300-1", limit: 5000 });
  k1.addUdhaar("0300-1", 1500, "2026-12-01");
  k1.addPayment("0300-1", 500, "2026-12-02");
  const saved = k1.getData();
  const k2 = createKhata(saved);
  equal(k2.getBalance("0300-1"), 1000, "Restored balance");
});
test("T32 (R1) Non-object input to addCustomer is refused", () => {
  const k = createKhata(); refused(k.addCustomer("not an object"), "Non-object input");
});
test("T33 (R2) Non-number amount is refused", () => {
  const k = shop(); refused(k.addUdhaar("0300-1", null, "2026-12-01"), "Null amount");
});