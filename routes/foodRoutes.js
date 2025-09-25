// routes/foodRoutes.js
const express = require('express');
const router = express.Router();
const foodController = require('../controllers/foodController');

// แสดงรายการอาหารทั้งหมด
router.get('/', foodController.getAllFoods);

// แสดงฟอร์มเพิ่มอาหารใหม่
router.get('/add', foodController.getAddFoodForm);

// เพิ่มอาหารใหม่
router.post('/add', foodController.addFood);

// ค้นหา
router.get('/search', foodController.searchFood);

// แสดงรายละเอียดอาหาร
router.get('/:id', foodController.getFoodById);

// แสดงฟอร์มแก้ไขอาหาร
router.get('/:id/edit', foodController.getEditFoodForm);

// อัปเดตอาหาร
router.post('/:id/edit', foodController.updateFood);

// ลบอาหาร
router.post('/:id/delete', foodController.deleteFood);

module.exports = router;