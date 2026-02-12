import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class UserService {
  private http = inject(HttpClient);
  
  searchUsers(query: string): Observable<User[]> {
    return this.http.get<User[]>(`http://localhost:3000/users?q=${query}`);
  }
}

// user.interface.ts
export interface User {
  id: number;
  name: string;
  email: string;
  avatar: string;
}
