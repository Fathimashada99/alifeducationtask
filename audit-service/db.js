const mysql=require("mysql2/promise");
const pool=mysql.createPool({
    host:"localhost",
    user:"root",
    password:"Teamwork@3",
    database:"audit_db"
});

module.exports=pool;