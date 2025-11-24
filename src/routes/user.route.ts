import express, {Router} from "express";
import {UserController} from "../controller/user.controller";
const router: Router = express();

const userController = new UserController()

router.get('/api/users', userController.getAllUser)

// GET single user - 
router.get('/api/users/:id', userController.getUserByID);

// POST new user - 
router.post('/api/users', userController.createUser);

// PUT update user - 
router.put('/api/users/:id', userController.updateUserByID);

// DELETE user - 
router.delete('/api/users/:id', userController.deleteUserByID);
