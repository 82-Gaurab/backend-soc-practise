import z from "zod";
import { IUserRepository, UserRepository } from "../repository/user.repository";
import { User } from "../types/user.type";
import { CreateUserDTO } from "../dtos/user.dto";

const userRepository: IUserRepository = new UserRepository();


export class UserServices {
  getAllUser = (): User[] => {
    let transformedUser = 
      userRepository.getAllUser().map(
        ur => {
          return {
            ...ur,
            name: ur.name.toUpperCase()
          }
        }
      )

    return transformedUser;
  } 

  getUserById = (id: string):User | undefined => {
    let transformedUser = userRepository.getUserByID(id);
    if(transformedUser == undefined) {
      throw new Error("No User of such ID");
    }

    return transformedUser;
  }

  createUser = (userData: CreateUserDTO): User => {
    const newUser: User = {
      ...userData,
      name: "",
      age: 0
    };
    // same as {id: bookData.id, title: bookData.title}
    let existingBook = userRepository.getUserByID(newUser.id);
    if(existingBook) {
      throw new Error("Book ID already exists");
    }
    return userRepository.createUser(newUser);
  }

  updateUserByID = (id: string, username: string, email: string, name: string, age: number) : User => {
    let existingUser = userRepository.getUserByID(id);

    if(existingUser == undefined) {
      throw new Error("No user exists")
    }
    
    return userRepository.updateUserByID(id, username, email, name, age);
  }
  
  
  
  deleteUserByID = (id:string): User => {
    let existingUser = userRepository.getUserByID(id);
    if(existingUser == undefined) {
      throw new Error("No user exists")
    }

    return userRepository.deleteUserByID(id);
  }
}