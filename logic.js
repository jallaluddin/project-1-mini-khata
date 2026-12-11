function createKhata(savedData) {
  let customers = [];

  if (savedData && typeof savedData === 'object' && Array.isArray(savedData.customers)) {
    customers = savedData.customers.map(c => ({
      name: c.name,
      phone: c.phone,
      limit: c.limit,
      transactions: Array.isArray(c.transactions) ? [...c.transactions] : []
    }));
  }

  function addCustomer({ name, phone, limit }) {
    if (typeof name !== 'string' || name.trim() === '') {
      return { ok: false, error: 'Name is required' };
    }
    if (typeof phone !== 'string' || phone.trim() === '') {
      return { ok: false, error: 'Phone is required' };
    }
    if (typeof limit !== 'number' || !Number.isInteger(limit) || limit <= 0) {
      return { ok: false, error: 'Limit must be a whole number above 0' };
    }

    const existing = customers.find(c => c.phone === phone);
    if (existing) {
      return { ok: false, error: 'Phone number already exists' };
    }

    customers.push({
      name: name.trim(),
      phone: phone.trim(),
      limit,
      transactions: []
    });
    return { ok: true };
  }

  function getBalance(phone) {
    const customer = customers.find(c => c.phone === phone);
    if (!customer) {
      return 0;
    }
    let balance = 0;
    for (const t of customer.transactions) {
      if (t.type === 'udhaar') {
        balance += t.amount;
      } else if (t.type === 'payment') {
        balance -= t.amount;
      }
    }
    return balance;
  }

  function addUdhaar(phone, amount, date) {
    if (typeof phone !== 'string' || phone.trim() === '') {
      return { ok: false, error: 'Phone is required' };
    }
    if (typeof amount !== 'number' || !Number.isInteger(amount) || amount <= 0) {
      return { ok: false, error: 'Amount must be a whole number above 0' };
    }
    if (typeof date !== 'string' || date.trim() === '') {
      return { ok: false, error: 'Date is required' };
    }

    const customer = customers.find(c => c.phone === phone);
    if (!customer) {
      return { ok: false, error: 'Customer not found' };
    }

    const currentBalance = getBalance(phone);
    const newBalance = currentBalance + amount;
    if (newBalance > customer.limit) {
      return { ok: false, error: 'Udhaar would exceed limit' };
    }

    customer.transactions.push({
      type: 'udhaar',
      amount,
      date: date.trim()
    });
    return { ok: true };
  }

  function addPayment(phone, amount, date) {
    if (typeof phone !== 'string' || phone.trim() === '') {
      return { ok: false, error: 'Phone is required' };
    }
    if (typeof amount !== 'number' || !Number.isInteger(amount) || amount <= 0) {
      return { ok: false, error: 'Amount must be a whole number above 0' };
    }
    if (typeof date !== 'string' || date.trim() === '') {
      return { ok: false, error: 'Date is required' };
    }

    const customer = customers.find(c => c.phone === phone);
    if (!customer) {
      return { ok: false, error: 'Customer not found' };
    }

    const currentBalance = getBalance(phone);
    if (amount > currentBalance) {
      return { ok: false, error: 'Payment cannot exceed balance' };
    }

    customer.transactions.push({
      type: 'payment',
      amount,
      date: date.trim()
    });
    return { ok: true };
  }

  function getData() {
    return { customers: customers.map(c => ({
      name: c.name,
      phone: c.phone,
      limit: c.limit,
      transactions: [...c.transactions]
    })) };
  }

  return {
    addCustomer,
    addUdhaar,
    addPayment,
    getBalance,
    getData
  };
}