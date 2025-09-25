// controllers/homeController.js
const Food = require('../models/Food');
const FoodType = require('../models/FoodType');

exports.getHomePage = (req, res) => {
    Food.getAll((err, foods) => {
        if (err) {
            console.error(err);
            return res.render('index', {
                title: "Welcome to Thai Food Information System",
                foods: [],
                error: 'ไม่สามารถโหลดข้อมูลอาหารได้'
            });
        }
        
        FoodType.getAll((err, types) => {
            if (err) {
                console.error(err);
                return res.render('index', {
                    title: "Welcome to Thai Food Information System",
                    foods: foods || [],
                    types: [],
                    error: 'ไม่สามารถโหลดข้อมูลประเภทอาหารได้'
                });
            }
            
            res.render('index', {
                title: "ยินดีต้อนรับสู่ระบบสารสนเทศอาหารไทย",
                foods: foods || [],
                types: types || []
            });
        });
    });
};