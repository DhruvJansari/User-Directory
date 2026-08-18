import { User, UsersResponse } from "@/types/user";

const BASE_URL = "https://dummyjson.com";

export class ApiError extends Error {
  status?: number;
  constructor(message: string, status?: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export async function getUsers(limit = 30): Promise<User[]> {
  const res = await fetch(`${BASE_URL}/users?limit=${limit}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new ApiError(
      `Failed to load the directory (status ${res.status}).`,
      res.status
    );
  }

  const data: UsersResponse = await res.json();
  return data.users;
}

export async function getUserById(id: string | number): Promise<User> {
  const res = await fetch(`${BASE_URL}/users/${id}`, {
    cache: "no-store",
  });

  if (res.status === 404) {
    throw new ApiError("No entry found for this person.", 404);
  }

  if (!res.ok) {
    throw new ApiError(
      `Failed to load this entry (status ${res.status}).`,
      res.status
    );
  }

  return res.json();
}
