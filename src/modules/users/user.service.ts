import { db } from "../../db";
import { NewUser } from "../../db/schema/users";
import * as userRepository from "./user.repository";

export const getAllUsers = () => {
  return userRepository.findAll();
};

export const getUserById = (id: number) => {
  return userRepository.findById(id);
};

export const createUser = async (payload: NewUser) => {
  const existing = await userRepository.findByEmail(payload.email);

  if (existing) {
    return {
      ok: false as const,
      error: "User with this email already exists",
    };
  }

  const user = await userRepository.create(payload);

  return {
    ok: true as const,
    data: user,
  };
};

export const updateUser = async (id: number, payload: Partial<NewUser>) => {
  const existing = await userRepository.findById(id);

  if (!existing) {
    return {
      ok: false as const,
      reason: "NOT_FOUND" as const,
      error: "User not found",
    };
  }

  if (payload.email !== undefined) {
    const emailOwner = await userRepository.findByEmail(payload.email);

    if (emailOwner && emailOwner.id !== id) {
      return {
        ok: false as const,
        reason: "EMAIL_TAKEN" as const,
        error: "Email is already in use",
      };
    }
  }

  const updatedUser = await userRepository.update(id, payload);

    if (!updatedUser) {
    return {
      ok: false as const,
      reason: "NOT_FOUND" as const,
      error: "User not found",
    };
  }

  return {
    ok: true as const,
    data: updatedUser
  };
};

export const deleteUser = async(id: number) => {
  const existing = await userRepository.findById(id);

  if (!existing) {
    return {
      ok: false as const,
      reason: "NOT_FOUND" as const,
      error: "User not found",
    };
  }

  return userRepository.remove(id);
}
