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

  function addUdhaar(phone, amount, date) {
    return { ok: false, error: 'Not implemented' };
  }

  function addPayment(phone, amount, date) {
    return { ok: false, error: 'Not implemented' };
  }

  function getBalance(phone) {
    return 0;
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