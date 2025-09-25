// models/FoodType.js
const db = require('../config/database');

class FoodType {
    static getAll(callback) {
        const query = 'SELECT * FROM food_types ORDER BY id DESC';
        db.query(query, callback);
    }

    static getById(id, callback) {
        const query = 'SELECT * FROM food_types WHERE id = ?';
        db.query(query, [id], callback);
    }

    static create(typeData, callback) {
        const query = 'INSERT INTO food_types (type_name, description) VALUES (?, ?)';
        const values = [typeData.type_name, typeData.description];
        db.query(query, values, callback);
    }

    static update(id, typeData, callback) {
        const query = 'UPDATE food_types SET type_name = ?, description = ? WHERE id = ?';
        const values = [typeData.type_name, typeData.description, id];
        db.query(query, values, callback);
    }

    static delete(id, callback) {
        const query = 'DELETE FROM food_types WHERE id = ?';
        db.query(query, [id], callback);
    }

    static getFoodsInType(typeId, callback) {
        const query = `
            SELECT f.*, ft.type_name 
            FROM foods f 
            JOIN food_types ft ON f.type_id = ft.id 
            WHERE f.type_id = ?
        `;
        db.query(query, [typeId], callback);
    }
}

module.exports = FoodType;