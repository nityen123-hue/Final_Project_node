import express from "express";
import mongoose from "mongoose";
import env from "dotenv";
import bcrypt from "bcryptjs"
import cors from "cors"



env.config();
const app = express();
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cors());
mongoose.connect(process.env.MONGODB_URI).then(()=>{
    console.log("DB connect");
    
}).catch((err)=>{
    console.log("msg: ",err);
    
});


const categotySchama = mongoose.Schema({
    categoryname : {
        required : true,
        type : String,
       unique : true
    },
    imgurl : {
        type : String,
        require : true
    },
    discription : {
        type : String,
        require : true
    }
});

const category = mongoose.model("category" , categotySchama);

app.get("/category", async (req, res) => {
   await category.create({
    categoryname : "Sport And Fitness",
    imgurl : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCS_Ob_pC8cC-Gt9LUEUaPRKp5wMbRlbMieV7TihDsmci_5LZUjVXZYsk&s=10",
    discription : "Sport And Fitness"
   });

   res.json({
    msg : "add data"
   })
});


app.get("/allcategory", async (req, res) => {
    try {
        const data = await category.find();

        console.log("CATEGORY DATA:", data);

        res.status(200).json({
            category: data
        });

    } catch (error) {
        console.log("ALL CATEGORY ERROR:", error);

        res.status(500).json({
            msg: error.message
        });
    }
});

const productSchama = mongoose.Schema({
    productName :{
         type : String,
        require : true
    },
    stock :{
         type : Number,
        require : true
    },
    price :{
         type : Number,
        require : true
    },
    imgurl :{
         type : String,
        require : true
    },
    category :{
         type : mongoose.Schema.Types.ObjectId,
        ref : "category"
    }
}, {timestamp : true})

const product = mongoose.model("product" , productSchama);



app.post("/addproduct", async (req, res) => {
 
    const data = req.body;
    const productdata = await product.create(data);

    res.status(201).json({
      msg: "Product Added Successfully",
      product: productdata,
    });

  } 
  
);

app.get("/getproduct" , async(req , res)=>{
    const getproduct = await product.find().populate("category");

    res.json({
        msg : "Get Product",
        getproduct : getproduct
    })
});


app.listen(process.env.PORT , ()=>{
    console.log("Server running");
    
});
