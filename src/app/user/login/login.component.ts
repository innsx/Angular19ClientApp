import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../shared/services/auth.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styles: ``,
})
export class LoginComponent implements OnInit {
  //in Angular 14+ can inject an instance of an object using inject( )
  //can still inject an instance of an object using the constructor( )
  private formBuilder = inject(FormBuilder);

  private isSubmitted: boolean = false;

  constructor(
    private authService: AuthService,
    private router: Router,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    if (this.authService.isLoggedIn()) {
      this.router.navigateByUrl('/dashboard');
    }
  }

  loginForm = this.formBuilder.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });

  hasDisplayableError(controlName: string): boolean {
    const control = this.loginForm.get(controlName);

    return (
      Boolean(control?.invalid) &&
      (this.isSubmitted || Boolean(control?.touched) || Boolean(control?.dirty))
    );
  }

  onSubmit() {
    this.isSubmitted = true;

    if (this.loginForm.valid) {
      this.authService.signinUser(this.loginForm.value).subscribe({
        next: (response: any) => {
          //'jwtToken' came from Net Web api generated token given 'name';
          this.authService.saveToken(response.jwtToken);
          this.router.navigateByUrl('/dashboard');
        },
        error: (err: any) => {
          if (err) {
            this.toastr.error('Incorrect Email or Password', 'Login failed');
          } else {
            console.log('Error during SignIn: \n', err);
          }
        },
      });
    }
  }
}
