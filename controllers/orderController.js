const Order = require('../models/Order');
const MenuItem = require('../models/MenuItem');
const QRCode = require('qrcode');

// Create order
exports.createOrder = async (req, res) => {
  try {
    const { items } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Items array is required' });
    }

    // Validate and populate order items
    const orderItems = [];
    let total = 0;

    for (const item of items) {
      const menuItem = await MenuItem.findById(item.menuItemId);
      if (!menuItem) {
        return res.status(404).json({ error: `Menu item ${item.menuItemId} not found` });
      }

      const quantity = parseInt(item.quantity) || 1;
      const subtotal = menuItem.price * quantity;

      orderItems.push({
        menuItem: menuItem._id,
        name: menuItem.name,
        price: menuItem.price,
        quantity: quantity,
        subtotal: subtotal
      });

      total += subtotal;
    }

    const order = new Order({
      items: orderItems,
      total: total,
      status: 'completed'
    });

    const savedOrder = await order.save();
    await savedOrder.populate('items.menuItem');

    res.status(201).json(savedOrder);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get daily sales report
exports.getSalesReport = async (req, res) => {
  try {
    const { date } = req.query;
    
    let startDate, endDate;
    
    if (date) {
      // If specific date provided
      startDate = new Date(date);
      startDate.setHours(0, 0, 0, 0);
      endDate = new Date(date);
      endDate.setHours(23, 59, 59, 999);
    } else {
      // Default to today
      startDate = new Date();
      startDate.setHours(0, 0, 0, 0);
      endDate = new Date();
      endDate.setHours(23, 59, 59, 999);
    }

    const orders = await Order.find({
      orderDate: {
        $gte: startDate,
        $lte: endDate
      },
      status: 'completed'
    }).populate('items.menuItem').sort({ orderDate: -1 });

    // Calculate totals
    const totalOrders = orders.length;
    const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
    const totalItems = orders.reduce((sum, order) => {
      return sum + order.items.reduce((itemSum, item) => itemSum + item.quantity, 0);
    }, 0);

    // Item-wise sales breakdown
    const itemSales = {};
    orders.forEach(order => {
      order.items.forEach(item => {
        if (itemSales[item.name]) {
          itemSales[item.name].quantity += item.quantity;
          itemSales[item.name].revenue += item.subtotal;
        } else {
          itemSales[item.name] = {
            quantity: item.quantity,
            revenue: item.subtotal
          };
        }
      });
    });

    res.json({
      date: startDate.toISOString().split('T')[0],
      orders: orders,
      summary: {
        totalOrders,
        totalRevenue,
        totalItems,
        itemSales: Object.entries(itemSales).map(([name, data]) => ({
          name,
          quantity: data.quantity,
          revenue: data.revenue
        }))
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get QR code for order
exports.getOrderQR = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('items.menuItem');

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    if (!order.total || order.total <= 0) {
      return res.status(400).json({ error: 'Invalid order amount' });
    }

    // ✅ Load UPI from ENV with fallback
    const upiId = process.env.UPI_ID || '7397508715@ptyes';
    const upiName = process.env.UPI_NAME || 'Restaurant Billing System';

    // ✅ Generate UPI Link - Fixed format for better compatibility
    const upiLink = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(upiName)}&am=${order.total.toFixed(2)}&cu=INR&tn=Order${order._id.toString().substring(0, 8)}`;
    
    console.log('Generated UPI Link:', upiLink); // Debug log
    console.log('UPI ID:', upiId);
    console.log('Order Total:', order.total);

    // ✅ Generate QR Code Image from UPI link
    const qrCodeDataURL = await QRCode.toDataURL(upiLink, {
      width: 300,
      margin: 2,
      errorCorrectionLevel: 'M'
    });

    res.json({
      success: true,
      orderId: order._id,
      qrCode: qrCodeDataURL,
      upiLink,
      order
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


