import { http } from './http';
import type { User } from '../types/users';
const USERS_URL = 'https://jsonplaceholder.typicode.com/users';
export async function fetchUsers() {
  const { data } = await http.get<User[]>(USERS_URL);
  return data;
}
export async function fetchUserById(id: string | number) {
  const { data } = await http.get<User>(`${USERS_URL}/${id}`);
  return data;
}
