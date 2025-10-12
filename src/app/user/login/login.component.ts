import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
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
export class LoginComponent {
  private formBuilder = inject(FormBuilder);
  private isSubmitted: boolean = false;
  constructor(
    private authService: AuthService,
    private router: Router,
    private toastr: ToastrService
  ) {}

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
          //jwtInSerializedFormat came from the Net Web api generated token given 'name';
          localStorage.setItem('token', response.jwtInSerializedFormat);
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
