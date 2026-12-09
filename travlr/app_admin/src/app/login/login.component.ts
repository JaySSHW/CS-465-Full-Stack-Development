import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { AuthenticationService } from '../services/authentication.service';
import { User } from '../data/user';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.css']
})
export class LoginComponent {

    public formError: string = '';

    public credentials: User = {
        name: '',
        email: '',
        password: ''
    };

    constructor(
        private authenticationService: AuthenticationService,
        private router: Router
    ) {}

    public onLoginSubmit(): void {
        this.formError = '';

        if (!this.credentials.email ||
            !this.credentials.password) {
            this.formError = 'All fields are required.';
        } else {
            this.doLogin();
        }
    }

    private doLogin(): void {
        this.authenticationService.login(this.credentials)
            .subscribe({
                next: () => {
                    this.router.navigateByUrl('/');
                },
                error: (err) => {
                    this.formError =
                        err.error?.message || 'Login failed.';
                }
            });
    }
}