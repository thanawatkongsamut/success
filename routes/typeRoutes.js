// routes/typeRoutes.js
const express = require('express');
const router = express.Router();
const typeController = require('../controllers/typeController');

// แสดงรายการประเภทอาหารทั้งหมด
router.get('/', typeController.getAllTypes);

// แสดงฟอร์มเพิ่มประเภทอาหารใหม่
router.get('/add', typeController.getAddTypeForm);

// เพิ่มประเภทอาหารใหม่
router.post('/add', typeController.addType);

// แสดงรายละเอียดประเภทอาหารและอาหารในประเภทนั้น
router.get('/:id', typeController.getTypeById);

// แสดงฟอร์มแก้ไขประเภทอาหาร
router.get('/:id/edit', typeController.getEditTypeForm);

// อัปเดตประเภทอาหาร
router.post('/:id/edit', typeController.updateType);

// ลบประเภทอาหาร
router.post('/:id/delete', typeController.deleteType);

module.exports = router;