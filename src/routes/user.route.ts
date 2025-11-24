import express, {Router} from "express";
import {UserController} from "../controller/user.controller";
const router: Router = express();

const userController = new UserController()

router.get('/', userController.getAllUser)

// GET single user - 
router.get('/:id', userController.getUserByID);

// POST new user - 
router.post('/', userController.createUser);

// PUT update user - 
router.put('/:id', userController.updateUserByID);

// DELETE user - 
router.delete('/:id', userController.deleteUserByID);

export default router;