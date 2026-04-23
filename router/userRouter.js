const express = require ("express")
const router = express.Router()

const {getUser,createUser,updateUser,deleteUser} = require("../controller/userController")

router.post('/create',createUser);
router.get('/select',getUser);
router.put('/update/:id',updateUser)
router.delete('/delete/:id',deleteUser)

module.exports=router;