import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'
import User from './model/user.js'
import Product from './model/product.js'

export async function Register(req, res) {
    try {
        const { name, email, password } = req.body;

        console.log(req.body);

        const existingUser = await User.findOne({ email });

        console.log(existingUser);

        if (existingUser) {
            return res.status(409).send({ msg: "Already Registered" });
        }

        const hashed = await bcrypt.hash(password, 10);

        await User.create({
            name,
            email,
            password: hashed,
        });

        return res.status(201).send({ msg: "Registration successful" });

    } catch (error) {
        console.log(error);
        return res.status(500).send({ msg: error.message });
    }
}


export async function Login(req,res) {
    try {
        const {email,password} = req.body
        
        const foundUser = await User.findOne({email})

        if(!foundUser){
            return res.status(404).send({msg:"Not found"})
        }
        
        const match = await bcrypt.compare(password,foundUser.password)

        if(!match){
            return res.status(401).send({msg:"Incorrect password"})
        }

        const token = jwt.sign(
            {id:foundUser.id},
            process.env.JWT_KEY,
            {expiresIn:'24h'}
        )

        return res.status(200).send({
            msg:"Login success",
            token
        })
    } catch (error) {

        return res.status(500).send({msg:"Internal server error"})
    }
}


export async function AddProduct(req, res) {
    try {
        const { title, description, price, category } = req.body;

        const product = await Product.create({
            title,
            description,
            price,
            category,
            userId: req.user.id
        });

        return res.status(201).send({
            msg: "Product Added",
            product,
            success: true
        });
    } catch (error) {
        console.log(error);
        return res.status(500).send({ msg: error.message });
    }
}

export async function GetProduct(req,res) {
    try {
        const product = await Product.find()
        return res.status(200).send(product)
    } catch (error) {
        return res.status(500).send({msg:"internal server error"})
    }
}


export async function DeleteProduct(req,res) {
    try {
        const product = await Product.findOneAndDelete({
            _id:req.params.id,
            userId:req.user.id
        })
        if(!product){
            return res.status(404).send({msg:"Not found"})
        }
        return res.status(200).send({msg:"Product deleted successfully"})
    } catch (error) {
        return res.status(500).send({msg:"Internal server error"})
    }
}


export async function UpdateProduct(req,res) {
    try {
        const updatedProduct = await Product.findOneAndUpdate(
           { _id:req.params.id,
            userId:req.user.id,
           },
           req.body,
           { new:true}
    )
        if(!updatedProduct){
            return res.status(404).send({msg:"Product not found"})
        }
        return res.status(200).send(updatedProduct)
    } catch (error) {
        return res.status(500).send({msg:"Internal server error"})
    }
}

export async function GetsingleProduct(req,res) {
    try {
        const product= await Product.findOne({
            _id: req.params.id,
             userId: req.user.id,
        })
        if(!product){
            return res.status(404).send({msg:"Product not found"})
        }
        return res.status(200).send(product)
    } catch (error) {
        return res.status(500).send({msg:" Internal server error"})
    }
}