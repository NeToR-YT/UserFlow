import { httpClient } from './httpClient';
import type {
  User,
  CreateUserDTO,
  UpdateUserDTO,
  UserQueryParams,
  PaginatedResponse,
} from '../types/user';

function buildQueryString(params: UserQueryParams): string {
  const searchParams = new URLSearchParams();

  if (params.page !== undefined) searchParams.set('page', String(params.page));
  if (params.limit !== undefined) searchParams.set('limit', String(params.limit));
  if (params.search) searchParams.set('search', params.search);
  if (params.sortBy) searchParams.set('sortBy', params.sortBy);
  if (params.sortOrder) searchParams.set('sortOrder', params.sortOrder);

  const qs = searchParams.toString();
  return qs ? `?${qs}` : '';
}

export function getUsers(params: UserQueryParams = {}): Promise<PaginatedResponse<User>> {
  const qs = buildQueryString(params);
  return httpClient.get<PaginatedResponse<User>>(`/users${qs}`);
}

export function getUserById(id: number): Promise<User> {
  return httpClient.get<User>(`/users/${id}`);
}

export function createUser(data: CreateUserDTO): Promise<User> {
  return httpClient.post<User>('/users', data);
}

export function updateUser(id: number, data: UpdateUserDTO): Promise<User> {
  return httpClient.patch<User>(`/users/${id}`, data);
}

export function deleteUser(id: number): Promise<void> {
  return httpClient.del<void>(`/users/${id}`);
}
