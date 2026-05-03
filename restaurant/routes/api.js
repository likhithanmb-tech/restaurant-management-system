const express = require('express');
const router = express.Router();
const db = require('../config/db');

// ===================== STAFF ROUTES =====================

// GET all staff
router.get('/staff', (req, res) => {
  db.query('SELECT * FROM staff ORDER BY id DESC', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// ADD staff
router.post('/staff', (req, res) => {
  const { name, role, phone, email, salary, shift } = req.body;
  const sql = 'INSERT INTO staff (name, role, phone, email, salary, shift) VALUES (?, ?, ?, ?, ?, ?)';
  db.query(sql, [name, role, phone, email, salary, shift], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Staff added successfully', id: result.insertId });
  });
});

// UPDATE staff
router.put('/staff/:id', (req, res) => {
  const { name, role, phone, email, salary, shift, status } = req.body;
  const sql = 'UPDATE staff SET name=?, role=?, phone=?, email=?, salary=?, shift=?, status=? WHERE id=?';
  db.query(sql, [name, role, phone, email, salary, shift, status, req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Staff updated successfully' });
  });
});

// DELETE staff
router.delete('/staff/:id', (req, res) => {
  db.query('DELETE FROM staff WHERE id=?', [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Staff deleted successfully' });
  });
});

// ===================== MENU ROUTES =====================

// GET all menu items
router.get('/menu', (req, res) => {
  db.query('SELECT * FROM menu ORDER BY category, name', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// ADD menu item
router.post('/menu', (req, res) => {
  const { name, category, price, description } = req.body;
  const sql = 'INSERT INTO menu (name, category, price, description) VALUES (?, ?, ?, ?)';
  db.query(sql, [name, category, price, description], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Menu item added', id: result.insertId });
  });
});

// UPDATE menu item
router.put('/menu/:id', (req, res) => {
  const { name, category, price, description, is_available } = req.body;
  const sql = 'UPDATE menu SET name=?, category=?, price=?, description=?, is_available=? WHERE id=?';
  db.query(sql, [name, category, price, description, is_available, req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Menu item updated' });
  });
});

// DELETE menu item
router.delete('/menu/:id', (req, res) => {
  db.query('DELETE FROM menu WHERE id=?', [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Menu item deleted' });
  });
});

// ===================== TABLES ROUTES =====================

// GET all tables
router.get('/tables', (req, res) => {
  db.query('SELECT * FROM tables ORDER BY table_number', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// UPDATE table status
router.put('/tables/:id', (req, res) => {
  const { status } = req.body;
  db.query('UPDATE tables SET status=? WHERE id=?', [status, req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Table status updated' });
  });
});

// ===================== RESERVATION ROUTES =====================

// GET all reservations
router.get('/reservations', (req, res) => {
  const sql = `SELECT r.*, t.table_number FROM reservations r 
               LEFT JOIN tables t ON r.table_id = t.id ORDER BY r.reservation_date, r.reservation_time`;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// ADD reservation
router.post('/reservations', (req, res) => {
  const { customer_name, phone, email, table_id, guests, reservation_date, reservation_time } = req.body;
  const sql = 'INSERT INTO reservations (customer_name, phone, email, table_id, guests, reservation_date, reservation_time) VALUES (?, ?, ?, ?, ?, ?, ?)';
  db.query(sql, [customer_name, phone, email, table_id, guests, reservation_date, reservation_time], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    // Mark table as reserved
    db.query('UPDATE tables SET status="Reserved" WHERE id=?', [table_id]);
    res.json({ message: 'Reservation added', id: result.insertId });
  });
});

// UPDATE reservation status
router.put('/reservations/:id', (req, res) => {
  const { status } = req.body;
  db.query('UPDATE reservations SET status=? WHERE id=?', [status, req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Reservation updated' });
  });
});

// DELETE reservation
router.delete('/reservations/:id', (req, res) => {
  db.query('DELETE FROM reservations WHERE id=?', [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Reservation cancelled' });
  });
});

// ===================== ORDER ROUTES =====================

// GET all orders with items
router.get('/orders', (req, res) => {
  const sql = `SELECT o.*, t.table_number, s.name as staff_name FROM orders o
               LEFT JOIN tables t ON o.table_id = t.id
               LEFT JOIN staff s ON o.staff_id = s.id ORDER BY o.created_at DESC`;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// GET order items for a specific order
router.get('/orders/:id/items', (req, res) => {
  const sql = `SELECT oi.*, m.name as item_name FROM order_items oi
               JOIN menu m ON oi.menu_id = m.id WHERE oi.order_id=?`;
  db.query(sql, [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// CREATE order
router.post('/orders', (req, res) => {
  const { table_id, staff_id, items, notes } = req.body;
  // items = [{ menu_id, quantity, unit_price }]
  const orderSql = 'INSERT INTO orders (table_id, staff_id, notes) VALUES (?, ?, ?)';
  db.query(orderSql, [table_id, staff_id, notes], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    const orderId = result.insertId;
    let total = 0;
    const itemValues = items.map(item => {
      total += item.quantity * item.unit_price;
      return [orderId, item.menu_id, item.quantity, item.unit_price];
    });
    db.query('INSERT INTO order_items (order_id, menu_id, quantity, unit_price) VALUES ?', [itemValues], (err2) => {
      if (err2) return res.status(500).json({ error: err2.message });
      db.query('UPDATE orders SET total_amount=? WHERE id=?', [total, orderId]);
      db.query('UPDATE tables SET status="Occupied" WHERE id=?', [table_id]);
      res.json({ message: 'Order created', id: orderId, total });
    });
  });
});

// UPDATE order status
router.put('/orders/:id', (req, res) => {
  const { status } = req.body;
  db.query('UPDATE orders SET status=? WHERE id=?', [status, req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Order status updated' });
  });
});

// ===================== BILLING ROUTES =====================

// GET all bills
router.get('/billing', (req, res) => {
  const sql = `SELECT b.*, o.table_id, t.table_number FROM billing b
               JOIN orders o ON b.order_id = o.id
               LEFT JOIN tables t ON o.table_id = t.id ORDER BY b.created_at DESC`;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// CREATE bill
router.post('/billing', (req, res) => {
  const { order_id, subtotal, tax, discount, total, payment_method } = req.body;
  const sql = 'INSERT INTO billing (order_id, subtotal, tax, discount, total, payment_method, payment_status) VALUES (?, ?, ?, ?, ?, ?, "Paid")';
  db.query(sql, [order_id, subtotal, tax, discount, total, payment_method], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    db.query('UPDATE orders SET status="Completed" WHERE id=?', [order_id]);
    res.json({ message: 'Bill generated', id: result.insertId });
  });
});

// ===================== DASHBOARD STATS =====================

router.get('/dashboard/stats', (req, res) => {
  const stats = {};
  db.query('SELECT COUNT(*) as total FROM staff WHERE status="Active"', (err, r) => {
    stats.staff = r[0].total;
    db.query('SELECT COUNT(*) as total FROM orders WHERE DATE(created_at)=CURDATE()', (err2, r2) => {
      stats.ordersToday = r2[0].total;
      db.query('SELECT IFNULL(SUM(total),0) as revenue FROM billing WHERE DATE(created_at)=CURDATE()', (err3, r3) => {
        stats.revenueToday = r3[0].revenue;
        db.query('SELECT COUNT(*) as total FROM reservations WHERE reservation_date=CURDATE() AND status!="Cancelled"', (err4, r4) => {
          stats.reservationsToday = r4[0].total;
          db.query('SELECT COUNT(*) as total FROM tables WHERE status="Available"', (err5, r5) => {
            stats.availableTables = r5[0].total;
            res.json(stats);
          });
        });
      });
    });
  });
});

module.exports = router;
