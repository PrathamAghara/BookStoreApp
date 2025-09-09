import express from "express"
import dotenv from "dotenv"
import mongoose from "mongoose";
import cors from 'cors';

import bookRoute from "./route/book.route.js";
import userRoute from "./route/user.route.js";

const app = express();

app.use(cors());
app.use(express.json());

dotenv.config(); 

const PORT = process.env.PORT || 4000;
const URI = process.env.mongoDBURI;
//connect to mondodb
try{
   mongoose.connect(URI,{
     useNewUrlParser: true,
     useUnifiedTopology: true
   });
   console.log("connect to mongoDB");
}
catch(error){
  console.log("Error", error);
}

//defining routes 
app.use("/book",bookRoute); 
app.use("/user",userRoute);

app.listen(PORT, () => {
  console.log(`Server start this port.... ${PORT}`)
})
