// controllers/typeController.js
const FoodType = require('../models/FoodType');

// แสดงรายการประเภทอาหารทั้งหมด
exports.getAllTypes = (req, res) => {
    FoodType.getAll((err, types) => {
        if (err) {
            console.error(err);
            return res.render('typeviews/list', {
                title: "ประเภทอาหาร",
                types: [],
                error: 'ไม่สามารถโหลดข้อมูลได้'
            });
        }
        res.render('typeviews/list', {
            title: "ประเภทอาหารทั้งหมด",
            types: types
        });
    });
};

// แสดงรายละเอียดประเภทอาหารและอาหารในประเภทนั้น
exports.getTypeById = (req, res) => {
    const id = req.params.id;
    
    FoodType.getById(id, (err, typeResults) => {
        if (err || typeResults.length === 0) {
            return res.redirect('/type');
        }
        
        FoodType.getFoodsInType(id, (err, foods) => {
            if (err) {
                console.error(err);
                foods = [];
            }
            
            res.render('typeviews/detail', {
                title: typeResults[0].type_name,
                type: typeResults[0],
                foods: foods
            });
        });
    });
};

// แสดงฟอร์มเพิ่มประเภทอาหารใหม่
exports.getAddTypeForm = (req, res) => {
    res.render('typeviews/add', {
        title: "เพิ่มประเภทอาหารใหม่"
    });
};

// เพิ่มประเภทอาหารใหม่
exports.addType = (req, res) => {
    const typeData = {
        type_name: req.body.type_name,
        description: req.body.description
    };

    FoodType.create(typeData, (err, result) => {
        if (err) {
            console.error(err);
            return res.redirect('/type/add');
        }
        res.redirect('/type');
    });
};

// แสดงฟอร์มแก้ไขประเภทอาหาร
exports.getEditTypeForm = (req, res) => {
    const id = req.params.id;
    
    FoodType.getById(id, (err, results) => {
        if (err || results.length === 0) {
            return res.redirect('/type');
        }
        
        res.render('typeviews/edit', {
            title: "แก้ไขประเภทอาหาร",
            type: results[0]
        });
    });
};

// อัปเดตประเภทอาหาร
exports.updateType = (req, res) => {
    const id = req.params.id;
    const typeData = {
        type_name: req.body.type_name,
        description: req.body.description
    };

    FoodType.update(id, typeData, (err, result) => {
        if (err) {
            console.error(err);
        }
        res.redirect('/type');
    });
};

// ลบประเภทอาหาร
exports.deleteType = (req, res) => {
    const id = req.params.id;
    
    FoodType.delete(id, (err, result) => {
        if (err) {
            console.error(err);
        }
        res.redirect('/type');
    });
};