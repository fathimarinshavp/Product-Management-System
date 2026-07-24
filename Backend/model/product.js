import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema({
    title:{
        type:String,
       
    },
    description:{
        type:String, 
        
    },
    price:{
        type:Number,
     
    },
    category:{   
        type:String, 
    },
     userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
})
const Product = mongoose.model('Product',ProductSchema)
export default Product