// ui.js – UI glue for Mini Khata
// This file handles DOM events, updates the UI, and persists data via localStorage.
// No DOM manipulation is done in logic.js; this file solely uses the pure functions.

// Load persisted state if present, otherwise start fresh.
let persisted = null;
try {
  const saved = localStorage.getItem('khataData');
  if (saved) persisted = JSON.parse(saved);
} catch (e) {
  // Corrupt storage – ignore and start fresh.
  persisted = null;
}

// Initialise the business logic object.
const khata = createKhata(persisted);

// Helper to display a message (error or success).
function showMessage(text, isError = false) {
  const el = document.getElementById('message');
  el.textContent = text;
  el.className = `message ${isError ? 'error' : 'success'}`;
}

// Render the list of customers with balances.
function renderCustomerList() {
  const container = document.getElementById('customerList');
  const customers = khata.getData().customers || [];
  if (customers.length === 0) {
    container.innerHTML = '<p>No customers yet. Add a customer above to get started.</p>';
    return;
  }
  container.innerHTML = customers.map(cust => {
    const balance = khata.getBalance(cust.phone);
    const udhaarTotal = (cust.transactions || []).filter(t => t.type === 'udhaar')
      .reduce((s, t) => s + t.amount, 0);
    const paymentTotal = (cust.transactions || []).filter(t => t.type === 'payment')
      .reduce((s, t) => s + t.amount, 0);
    return `
      <div class="customer-card">
        <h3>${cust.name} (${cust.phone})</h3>
        <p>Udhaar: +${udhaarTotal} | Payment: -${paymentTotal}</p>
        <p class="balance">Balance: Rs ${balance}</p>
        <p class="limit">Limit: Rs ${cust.limit}${balance >= cust.limit ? ' (at limit)' : ''}</p>
      </div>`;
  }).join('');
}

// Persist the current state to localStorage.
function persist() {
  try {
    const data = khata.getData();
    localStorage.setItem('khataData', JSON.stringify(data));
  } catch (e) {
    // If storage fails (quota, private mode) we still want to show an error.
    showMessage('Unable to save data: ' + (e.message || e), true);
  }
}

// Clear input fields for a given prefix (e.g., "cust", "udhaar", "pay").
function clearForm(prefix) {
  const fields = ['Name', 'Phone', 'Limit', 'Amount', 'Date'];
  fields.forEach(suffix => {
    const el = document.getElementById(`${prefix}${suffix}`);
    if (el) {
      if (el.type === 'date') {
        // Reset date to today for convenience.
        el.value = new Date().toISOString().slice(0, 10);
      } else {
        el.value = '';
      }
    }
  });
}

// ---------- Event Handlers ----------

window.addCustomer = function () {
  const name = document.getElementById('custName').value.trim();
  const phone = document.getElementById('custPhone').value.trim();
  const limitStr = document.getElementById('custLimit').value.trim();
  const limit = limitStr === '' ? NaN : parseInt(limitStr, 10);

  const result = khata.addCustomer({ name, phone, limit });
  if (result.ok) {
    showMessage('Customer added successfully.');
    persist();
    renderCustomerList();
    clearForm('cust');
  } else {
    showMessage(result.error || 'Failed to add customer.', true);
  }
};

window.addUdhaar = function () {
  const phone = document.getElementById('udhaarPhone').value.trim();
  const amountStr = document.getElementById('udhaarAmount').value.trim();
  const amount = amountStr === '' ? NaN : parseInt(amountStr, 10);
  const date = document.getElementById('udhaarDate').value.trim();

  const result = khata.addUdhaar(phone, amount, date);
  if (result.ok) {
    showMessage('Udhaar recorded.');
    persist();
    renderCustomerList();
    clearForm('udhaar');
  } else {
    showMessage(result.error || 'Failed to add udhaar.', true);
  }
};

window.addPayment = function () {
  const phone = document.getElementById('payPhone').value.trim();
  const amountStr = document.getElementById('payAmount').value.trim();
  const amount = amountStr === '' ? NaN : parseInt(amountStr, 10);
  const date = document.getElementById('payDate').value.trim();

  const result = khata.addPayment(phone, amount, date);
  if (result.ok) {
    showMessage('Payment recorded.');
    persist();
    renderCustomerList();
    clearForm('pay');
  } else {
    showMessage(result.error || 'Failed to add payment.', true);
  }
};

// On initial load, render any existing customers.
renderCustomerList();