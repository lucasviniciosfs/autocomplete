import { Component, inject, input, output, signal } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Observable, debounceTime, distinctUntilChanged, map, switchMap, take } from 'rxjs';
import { User, UserService } from '../user';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-autocomplete',
  imports: [ReactiveFormsModule],
  templateUrl: './autocomplete.html',
  styleUrl: './autocomplete.css',
})
export class Autocomplete {
  userService = inject(UserService)

  formControlName = input('');
  searchFn = input();
  minChars = input(0);
  debounceTime = input(0);
  placeholder = input('');
  itemSelected = output();
  users = signal<User[]>([]);

  form: FormGroup = new FormGroup({});
  fb!: FormBuilder;

  ngOnInit(){
    this.form.addControl(this.formControlName(), new FormControl('', [Validators.required, Validators.min(this.minChars())]))
    this.form.get(this.formControlName())?.valueChanges.pipe(
      debounceTime(this.debounceTime()),
      distinctUntilChanged((prev, curr) => prev === curr),
      switchMap((searchText: string) => 
        this.userService.searchUsers(searchText).pipe(
          map(usersResponse => this.users.set(usersResponse))
        )
      ),
      take(1)
    ).subscribe();
  }

  search(){

  }
}
