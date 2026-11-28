
import express from 'express';
import 'dotenv/config';

const app = express();
app.use(express.json());

app.get("/",(req,res)=>{
    res.send("Homepage")
})

app.get("/contact", (req,res)=>{
    res.send("Contact page")
})

app.get("/about", (req,res)=> {
    res.send("About page")
})

app.get("/info", (req,res) => {
    res.send("Info page")
})

app.get("/product", (req,res)=> {
    res.send("Product page")
})

const PORT = process.env.PORT || 3000;

app.listen(PORT,()=>{
    console.log(`server listening on port ${PORT}`);
    
})