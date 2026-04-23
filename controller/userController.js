const User = require("../model/userModel")

//creating user

const createUser = async(req,res) =>{
   try{
      const user=await User.create(req.body)
      res.status(200).json(user)
   }catch{
      console.error("error is",error)
   }
}


//getting user

const getUser = async(req,res) =>{
   try{
      const user=await User.find();
      res.status(200).json(user)
   }catch{
      console.error("error is",error)
   }
}


const updateUser = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findByIdAndUpdate(
      id,
      { $set: req.body },
      { returnDocument: "after" }
    );

    res.status(200).json(user);
  } catch (error) {
    console.error("error is", error);
    res.status(500).json({ message: error.message });
  }
};

const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findByIdAndDelete(id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ message: "User deleted", user });
  } catch (error) {
    console.error("error is", error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = {createUser,getUser,updateUser,deleteUser}