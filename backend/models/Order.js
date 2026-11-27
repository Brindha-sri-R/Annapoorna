/**
 * Order schema reference (ready for Mongoose / MongoDB Atlas)
 * Fields:
 * - orderCode: String (unique, e.g. ANN-XXXX)
 * - customerName: String (required)
 * - phone: String (required)
 * - email: String
 * - orderType: 'dine-in' | 'takeaway' | 'delivery'
 * - addressOrTable: String
 * - notes: String
 * - items: [{ id, name, price, quantity }]
 * - subtotal: Number
 * - status: 'received' | 'preparing' | 'ready' | 'completed'
 * - createdAt: Date
 */
module.exports = {
  collection: 'orders',
  createOrderPayload(body) {
    const items = Array.isArray(body.items) ? body.items : [];
    const subtotal = items.reduce((sum, i) => sum + Number(i.price || 0) * Number(i.quantity || 0), 0);
    return {
      orderCode: `ANN-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: String(body.customerName || '').trim(),
      phone: String(body.phone || '').trim(),
      email: String(body.email || '').trim(),
      orderType: ['dine-in', 'takeaway', 'delivery'].includes(body.orderType) ? body.orderType : 'takeaway',
      addressOrTable: String(body.addressOrTable || '').trim(),
      notes: String(body.notes || '').trim(),
      items: items.map(i => ({
        id: String(i.id || ''),
        name: String(i.name || ''),
        price: Number(i.price || 0),
        quantity: Number(i.quantity || 1),
      })),
      subtotal,
      status: 'received',
      createdAt: new Date().toISOString(),
    };
  },
};
