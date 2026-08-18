export interface User {
  id: number;
  firstName: string;
  lastName: string;
  maidenName?: string;
  email: string;
  phone?: string;
  username: string;
  gender: string;
  age: number;
  birthDate?: string;
  image?: string;
  company?: {
    title?: string;
    name?: string;
    department?: string;
  };
  address?: {
    address?: string;
    city?: string;
    state?: string;
    postalCode?: string;
    country?: string;
  };
}

export interface UsersResponse {
  users: User[];
}
