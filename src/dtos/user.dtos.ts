import z from "zod";
import { UserSchema } from "../types/user.type";

const CreateUserDTO = UserSchema.pick({id: true, username:true, email: true});
type CreateUserDTO = z.infer<typeof CreateUserDTO>