import { User } from "../types/user.type";

let users: User[] = [
  { id: "user1", username: 'john_doe', email: 'john@example.com', name: 'John Doe', age: 30 },
  { id: "user2", username: 'jane_smith', email: 'jane@example.com', name: 'Jane Smith', age: 25 },
];

export interface IUserRepository{
  getAllUser() : User[];
  getUserByID(id: string) : User | undefined;
  createUser(user: User): User;
  updateUserByID(id: string, username: string, email: string, name: string, age: number): User;
  deleteUserByID(id: string): User;
}

export class UserRepository implements IUserRepository{
  updateUserByID(id: string, username: string, email: string, name: string, age: number): User {
    const userIndex : number = users.findIndex(u => u.id == id);

    users[userIndex] = {
      id,
      username,
      email,
      name,
      age
    }

    return users[userIndex];
  }
  getAllUser(): User[] {
    return users;
  }
  getUserByID(id: string): User | undefined {
    return users.find(uk => uk.id == id);
  }
  createUser(newUser: User): User {
    users.push(newUser);
    return newUser;
  }

  deleteUserByID(id: string): User {
    const userIndex : number = users.findIndex(u => u.id == id);
    users.splice(userIndex,1);
    return users[userIndex];
  }

}