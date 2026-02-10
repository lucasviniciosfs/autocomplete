import { Component, ElementRef, inject } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { Autocomplete } from './app/autocomplete/autocomplete';
import { UserService } from './app/user';

@Component({
  selector: 'app-root',
  template: `
  <app-autocomplete
    formControlName="user"
    [searchFn]="searchUsers$"
    [minChars]="2"
    [debounceTime]="300"
    placeholder="Buscar usuário..."
    (itemSelected)="onUserSelected($event)">
    
    <ng-template #itemTemplate let-user>
      <img [src]="user.avatar" />
      <span>{{ user.name }}</span>
      <small>{{ user.email }}</small>
    </ng-template>
  </app-autocomplete>
  `,
  imports: [Autocomplete]
})
export class App {
  name = 'Angular';
  userService = inject(UserService)

  searchUsers$ = this.userService.searchUsers;

  onUserSelected(event: any){

  }
}

bootstrapApplication(App);
