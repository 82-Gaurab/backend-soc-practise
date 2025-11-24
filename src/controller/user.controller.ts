import { Request, Response } from "express";
import z from "zod";
import type { User } from "../types/user.type";
import { UserServices } from "../services/user.service";
import { CreateUserDTO } from "../dtos/user.dto";

const userServices = new UserServices();

export class UserController {
  getAllUser = (req: Request, res: Response) => {
    const return_users: User[] = userServices.getAllUser();
    res.status(200).json(return_users);
  }

  getUserByID = (req: Request, res: Response) => {
    const return_user : User | undefined = userServices.getUserById(req.params.id);
    res.status(200).json(return_user);
  }

  createUser = (req:Request, res: Response) => {
    const validate = CreateUserDTO.safeParse(req.body);
    console.log(req.body)
    if(!validate.success){
      return res.status(400).json({msg: `Failed in validation ${req.body}` ,error: validate.error});
    }

    const {id, username, email} = validate.data;

    const newUser = userServices.createUser({id,username,email});

    res.status(200).json(newUser);
  }

  updateUserByID = (req: Request, res: Response) => {
    const existingUser = userServices.getUserById(req.params.id);
    if (existingUser == undefined) {
      res.status(400).send("User id doesn't exists");
    }

    const {username, email, name, age} = req.body;

    userServices.updateUserByID(req.params.id, username, email, name, age);

    res.status(200).json(existingUser);
  }

  deleteUserByID = (req:Request, res: Response) => {
    const id = req.params.id;
    const existingUser = userServices.getUserById(id);
    if(existingUser == undefined) {
      res.status(400).send("No such user id exists")
    }

    const deletedUser = userServices.deleteUserByID(id);

    res.status(200).json(deletedUser);
  }
}