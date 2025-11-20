import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  // 🔹 INTERPOLATION
  appTitle = 'My Modular Angular App';
  username = 'Iheb';
  user = {
    firstName: 'Iheb',
    lastName: 'Jlassi'
  };

  // 🔹 PROPERTY BINDING
  profileImageUrl = 'https://via.placeholder.com/150';
  isLoggedIn = false;

  // 🔹 EVENT BINDING
  loginStatusMessage = 'User is logged out.';

  // 🔹 TWO-WAY BINDING ([(ngModel)])
  message = 'Hello Angular!';
  favoriteColor = 'red';

  // 🔹 *ngFor & *ngIf
  courses = ['Angular', 'TypeScript', 'HTML', 'CSS'];
  showCourses = true;

  // 🔹 Pipes
  today = new Date();
  productPrice = 199.99;

  // 🔹 Other example for events
  counter = 0;
  lastInputValue = '';

  toggleLogin() {
    this.isLoggedIn = !this.isLoggedIn;
    this.loginStatusMessage = this.isLoggedIn
      ? 'User is logged in.'
      : 'User is logged out.';
  }

  increment() {
    this.counter++;
  }

  decrement() {
    this.counter--;
  }

  onInputChange(event: Event) {
    const target = event.target as HTMLInputElement;
    this.lastInputValue = target.value;
  }
}
