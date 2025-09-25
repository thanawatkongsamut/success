// models/Food.js
const db = require('../config/database');

class Food {
    static getAll(callback) {
        const query = `
            SELECT f.*, ft.type_name 
            FROM foods f 
            LEFT JOIN food_types ft ON f.type_id = ft.id 
            ORDER BY f.id DESC
        `;
        db.query(query, callback);
    }

    static getById(id, callback) {
        const query = `
            SELECT f.*, ft.type_name 
            FROM foods f 
            LEFT JOIN food_types ft ON f.type_id = ft.id 
            WHERE f.id = ?
        `;
        db.query(query, [id], callback);
    }

    static create(foodData, callback) {
        const query = `
            INSERT INTO foods (food_name, description, ingredients, price, type_id, image_url) 
            VALUES (?, ?, ?, ?, ?, ?)
        `;
        const values = [
            foodData.food_name,
            foodData.description,
            foodData.ingredients,
            foodData.price,
            foodData.type_id,
            foodData.image_url
        ];
        db.query(query, values, callback);
    }

    static update(id, foodData, callback) {
        const query = `
            UPDATE foods 
            SET food_name = ?, description = ?, ingredients = ?, price = ?, type_id = ?, image_url = ? 
            WHERE id = ?
        `;
        const values = [
            foodData.food_name,
            foodData.description,
            foodData.ingredients,
            foodData.price,
            foodData.type_id,
            foodData.image_url,
            id
        ];
        db.query(query, values, callback);
    }

    static delete(id, callback) {
        const query = 'DELETE FROM foods WHERE id = ?';
        db.query(query, [id], callback);
    }
}

module.exports = Food;