// controllers/foodController.js
const db = require('../config/database');
const Food = require('../models/Food');
const FoodType = require('../models/FoodType');

// แสดงรายการอาหารทั้งหมด
exports.getAllFoods = (req, res) => {
    Food.getAll((err, foods) => {
        if (err) {
            console.error(err);
            return res.render('foodviews/list', {
                title: "รายการอาหาร",
                foods: [],
                error: 'ไม่สามารถโหลดข้อมูลได้'
            });
        }
        res.render('foodviews/list', {
            title: "รายการอาหารทั้งหมด",
            foods: foods
        });
    });
};

// แสดงรายละเอียดอาหาร
exports.getFoodById = (req, res) => {
    const id = req.params.id;
    Food.getById(id, (err, results) => {
        if (err || results.length === 0) {
            return res.redirect('/food');
        }
        res.render('foodviews/detail', {
            title: results[0].food_name,
            food: results[0]
        });
    });
};

// แสดงฟอร์มเพิ่มอาหารใหม่
exports.getAddFoodForm = (req, res) => {
    FoodType.getAll((err, types) => {
        if (err) {
            console.error(err);
            return res.redirect('/food');
        }
        res.render('foodviews/add', {
            title: "เพิ่มอาหารใหม่",
            types: types
        });
    });
};

// เพิ่มอาหารใหม่
exports.addFood = (req, res) => {
    const foodData = {
        food_name: req.body.food_name,
        description: req.body.description,
        ingredients: req.body.ingredients,
        price: req.body.price,
        type_id: req.body.type_id,
        image_url: req.body.image_url || 'default-food.jpg'
    };

    Food.create(foodData, (err, result) => {
        if (err) {
            console.error(err);
            return res.redirect('/food/add');
        }
        res.redirect('/food');
    });
};

// แสดงฟอร์มแก้ไขอาหาร
exports.getEditFoodForm = (req, res) => {
    const id = req.params.id;
    
    Food.getById(id, (err, foodResults) => {
        if (err || foodResults.length === 0) {
            return res.redirect('/food');
        }
        
        FoodType.getAll((err, types) => {
            if (err) {
                console.error(err);
                return res.redirect('/food');
            }
            
            res.render('foodviews/edit', {
                title: "แก้ไขอาหาร",
                food: foodResults[0],
                types: types
            });
        });
    });
};

// อัปเดตอาหาร
exports.updateFood = (req, res) => {
    const id = req.params.id;
    const foodData = {
        food_name: req.body.food_name,
        description: req.body.description,
        ingredients: req.body.ingredients,
        price: req.body.price,
        type_id: req.body.type_id,
        image_url: req.body.image_url
    };

    Food.update(id, foodData, (err, result) => {
        if (err) {
            console.error(err);
        }
        res.redirect('/food');
    });
};

// ลบอาหาร
exports.deleteFood = (req, res) => {
    const id = req.params.id;
    
    Food.delete(id, (err, result) => {
        if (err) {
            console.error(err);
        }
        res.redirect('/food');
    });
};

// ค้นหาอาหาร
exports.searchFood = (req, res) => {
    const searchTerm = req.query.search;
    if (!searchTerm) {
        return res.redirect('/food');
    }
    
    const query = `
        SELECT f.*, ft.type_name 
        FROM foods f 
        LEFT JOIN food_types ft ON f.type_id = ft.id 
        WHERE f.food_name LIKE ? OR f.description LIKE ?
        ORDER BY f.id DESC
    `;
    
    db.query(query, [`%${searchTerm}%`, `%${searchTerm}%`], (err, results) => {
        if (err) {
            console.error(err);
            return res.redirect('/food');
        }
        
        res.render('foodviews/list', {
            title: `ผลการค้นหา: "${searchTerm}"`,
            foods: results,
            searchTerm: searchTerm
        });
    });
};