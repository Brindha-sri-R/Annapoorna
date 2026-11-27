module.exports = {
  collection: 'contacts',
  createContactPayload(body) {
    return {
      ticketId: `MSG-${Math.floor(1000 + Math.random() * 9000)}`,
      name: String(body.name || '').trim(),
      phone: String(body.phone || '').trim(),
      email: String(body.email || '').trim(),
      subject: String(body.subject || '').trim(),
      message: String(body.message || '').trim(),
      createdAt: new Date().toISOString(),
    };
  },
};
