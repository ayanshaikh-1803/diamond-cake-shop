const PDFDocument = require('pdfkit');

const generateInvoice = (order, res) => {
  const doc = new PDFDocument({ margin: 50 });
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename=invoice-${order._id}.pdf`);
  doc.pipe(res);

  // Header
  doc.fontSize(24).fillColor('#D97706').text('BakeMart', { align: 'center' });
  doc.fontSize(10).fillColor('#666').text('Fresh Baked With Love', { align: 'center' });
  doc.moveDown();
  doc.strokeColor('#D97706').lineWidth(2).moveTo(50, doc.y).lineTo(550, doc.y).stroke();
  doc.moveDown();

  // Invoice Info
  doc.fontSize(12).fillColor('#000');
  doc.text(`Invoice #: ${order._id}`, 50);
  doc.text(`Date: ${new Date(order.createdAt).toLocaleDateString('en-IN')}`);
  doc.text(`Status: ${order.orderStatus}`);
  doc.moveDown();

  // Customer
  doc.fontSize(13).fillColor('#D97706').text('Customer Details');
  doc.fontSize(11).fillColor('#000');
  doc.text(`Name: ${order.shippingAddress.fullName}`);
  doc.text(`Phone: ${order.shippingAddress.phone}`);
  doc.text(`Address: ${order.shippingAddress.address}, ${order.shippingAddress.city}, ${order.shippingAddress.state} - ${order.shippingAddress.pincode}`);
  doc.moveDown();

  // Items Table
  doc.fontSize(13).fillColor('#D97706').text('Order Items');
  doc.moveDown(0.5);
  doc.fontSize(11).fillColor('#000');
  order.items.forEach((item, i) => {
    doc.text(`${i + 1}. ${item.name} (${item.weight}) x${item.quantity} — ₹${item.price * item.quantity}`);
  });
  doc.moveDown();

  // Totals
  doc.strokeColor('#ccc').lineWidth(1).moveTo(50, doc.y).lineTo(550, doc.y).stroke();
  doc.moveDown(0.5);
  doc.text(`Items Total:     ₹${order.itemsPrice}`);
  doc.text(`Discount:        -₹${order.discountAmount}`);
  doc.text(`Delivery Charge: ₹${order.deliveryCharge}`);
  doc.fontSize(13).fillColor('#D97706').text(`TOTAL:           ₹${order.totalPrice}`, { bold: true });

  doc.end();
};

module.exports = generateInvoice;
