import { NewUser } from "../../db/schema/users";
import * as userRepository from "./user.repository";

export const getAllUsers = () => {
  return userRepository.findAll();
} 

export const getUserById = (id: number) => {
  return userRepository.findById(id);
}

export const createUser = async(payload: NewUser) => {
  const existing = await userRepository.findByEmail(payload.email);

  if(existing){
    return {
      ok: false as const,
      error: "User with this email already exists"
    }
  }

  const user = await userRepository.create(payload);

  return {
    ok: true as const,
    data: user  
  }
}

