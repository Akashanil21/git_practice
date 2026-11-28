
import express from 'express';
import 'dotenv/config';
import routes from './src/routes/index.js';

const app = express();
app.use(express.json());

app.use("/", routes)

app.get("/product", (req,res)=> {
    res.send("Product page")
})

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`server listening on port ${PORT}`);

})