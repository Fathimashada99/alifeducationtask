const express=require("express");
const cors=require("cors");
const pool=require("./db");

const app=express();
app.use(cors());
app.use(express.json());

(async()=>{
    await pool.execute(`CREATE TABLE IF NOT EXISTS audits(
        id INT AUTO_INCREMENT PRIMARY KEY,
        action VARCHAR(50),
        performedBy VARCHAR(255),
        targetUser VARCHAR(255),
        timestamp DATETIME)`);
})();

app.post("/audit",async(req,res)=>{
    try{
        const{action,performedBy,targetUser,timestamp}=req.body;
        await pool.execute(
            "INSERT INTO audits(action,performedBy,targetUser,timestamp) VALUES(?,?,?,?)",
            [action,performedBy,targetUser||null,new Date(timestamp)]
        );
        res.status(201).json({message:"Audit Saved"});
    }
    catch{
        res.status(500).json({error:"Failed"});
    }
});

app.get("/audit",async(req,res)=>{
    const[logs]=await pool.execute(
            "SELECT * FROM audits ORDER BY timestamp DESC");
    res.json(logs);
});

app.listen(4001,()=>console.log("AUDIT SERVICE RUNNING ON 4001 PORT"));
