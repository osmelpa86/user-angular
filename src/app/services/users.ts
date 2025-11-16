import { inject, Inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { User, UserPaginated } from '../types/types';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../environments/environment.development.js';

@Injectable({
  providedIn: 'root',
})
export class UsersService {
  private readonly API = environment.API_URL;
  private readonly http = inject(HttpClient);

  users = signal<User[]>([]);
  total = signal<number>(0);
  limit = signal<number>(0);
  skip = signal<number>(0);
  loading = signal<boolean>(false);
  error = signal<string | null>(null);

  async getAll(skip: number = 0, limit: number = 10): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      const response = await firstValueFrom(this.http.get<UserPaginated>(`${this.API}/?skip=${skip}&limit=${limit}`));
      this.users.set(response.users);
      this.total.set(response.total);
      this.limit.set(response.limit);
      this.skip.set(response.skip);
    } catch (err) {
      this.loading.set(false);
      console.error(err);
      this.error.set('Error al cargar los usuarios');
    } finally {
      this.loading.set(false);
    }
  }

  async getById(id: number): Promise<User | null> {
    this.loading.set(true);
    try {
      return await firstValueFrom(this.http.get<User>(`${this.API}/${id}`));
    } catch (err) {
      console.log(err);
      this.loading.set(false);
      this.error.set('Error opteniendo el usuario');
      return null;
    } finally {
      this.loading.set(false);
    }
  }

  async create(user: Partial<User>): Promise<User | null> {
    this.loading.set(false);
    try {
      const created = await firstValueFrom(this.http.post<User>(`${this.API}/add`, user));
      this.users.update(users => [ ...users, created ]);
      return created;
    } catch (err) {
      console.log(err);
      this.loading.set(false);
      this.error.set('Error al crear el usuaro');
      return null;
    } finally {
      this.loading.set(false);
    }
  }

  async update(user: Partial<User>, id: number): Promise<User | null> {
    this.loading.set(true);
    try {
      const updated = await firstValueFrom(this.http.put<User>(`${this.API}/${id}`, user));
      this.users.update(users =>
        users.map(u => (u.id === id) ? { ...u, ...updated } : u)
      );
      return updated;
    } catch (err) {
      console.log(err);
      this.loading.set(false);
      this.error.set('Error al actualizar el usuario');
      return null;
    } finally {
      this.loading.set(false);
    }
  }

  async delete(id: number): Promise<void> {
    this.loading.set(true);
    try {
      await firstValueFrom(this.http.delete(`${this.API}/${id}`))
      this.users.update(users => users.filter(u => u.id === id))
    } catch (err) {
      console.log(err);
      this.loading.set(false);
      this.error.set('Error al eliminar el usuario');
    } finally {
      this.loading.set(false);
    }
  }
}
