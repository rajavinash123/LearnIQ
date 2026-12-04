const mongoose=require('mongoose');


async function connetdDB(){
    try{
       await mongoose.connect(process.env.MONGO_URI)
       console.log("mongoose connected successfully")
    }catch(err){
        console.log(err,"mongoose connection failed")
    }
}


module.exports=connetdDB;