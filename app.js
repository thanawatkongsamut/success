// app.js
const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const app = express();

// เรียกใช้ Routes
const homeRoutes = require('./routes/homeRoutes');
const foodRoutes = require('./routes/foodRoutes');
const typeRoutes = require('./routes/typeRoutes');

// Configure middleware
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Routes for the app
app.use('/', homeRoutes);
app.use('/food', foodRoutes);
app.use('/type', typeRoutes);

// 404 Handler
app.use((req, res) => {
    res.status(404).render('404', {
        title: 'ไม่พบหน้าที่ต้องการ'
    });
});

// เปิดเซิร์ฟเวอร์ที่ port 3000
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});