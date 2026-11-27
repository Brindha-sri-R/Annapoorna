module.exports = {
  collection: 'reservations',
  createReservationPayload(body) {
    return {
      bookingCode: `RES-${Math.floor(1000 + Math.random() * 9000)}`,
      name: String(body.name || '').trim(),
      phone: String(body.phone || '').trim(),
      email: String(body.email || '').trim(),
      guests: Number(body.guests || 2),
      date: String(body.date || '').trim(),
      time: String(body.time || '').trim(),
      requests: String(body.requests || '').trim(),
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };
  },
};
