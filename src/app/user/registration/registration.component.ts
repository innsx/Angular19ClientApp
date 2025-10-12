import { FirstkeyPipe } from './../../shared/pipes/firstkey.pipe';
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
import { AuthService } from '../../shared/services/auth.service';
import { ToastrService } from 'ngx-toastr';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-registration',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, FirstkeyPipe, RouterLink],
  templateUrl: './registration.component.html',
  styles: ``,
})
export class RegistrationComponent {
  private formBuilder = inject(FormBuilder);

  constructor(
    private authService: AuthService,
    private toastr: ToastrService
  ) {}

  isSubmitted: boolean = false;

  passwordMatchValidator: ValidatorFn = (control: AbstractControl): null => {
    const password = control.get('password');
    const confirmPassword = control.get('confirmPassword');

    if (
      password &&
      confirmPassword &&
      password.value != confirmPassword.value
    ) {
      confirmPassword?.setErrors({ passwordMismatch: true });
    } else {
      confirmPassword?.setErrors(null);
    }

    return null;
  };

  registerForm = this.formBuilder.group(
    {
      fullName: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      gender: ['', [Validators.required, Validators.pattern(/(^[a-zA-Z]+$)/)]],
      age: ['', [Validators.required, Validators.pattern(/^\d+$/)]],
      role: [
        '',
        [Validators.required, Validators.pattern(/(^[a-zA-Z0-9 ]+$)/)],
      ],
      libraryId: ['', Validators.pattern(/(^[0-9]+$)/)],
      password: [
        '',
        [
          Validators.required,
          Validators.minLength(6),
          Validators.pattern(/(?=.*[^a-zA-Z0-9 ])/),
        ],
      ],
      confirmPassword: [''],
    },
    { validators: this.passwordMatchValidator }
  );

  onSubmit() {
    this.isSubmitted = true;

    if (this.registerForm.valid) {
      this.authService.createUser(this.registerForm.value).subscribe({
        next: (response: any) => {
          if (response.succeeded) {
            this.registerForm.reset();

            this.isSubmitted = false;

            this.toastr.success<any>(
              'New user created!',
              'Registration is Successful'
            );
          }
        },
        error: (err: any) => {
          if (err.error) {
            this.toastr.error(err.error, 'Registration Failed.');

            // err.error.get((x: any) => {
            //   switch (x.code) {
            //     case 'DuplicateUserName':
            //       break;

            //     case 'DuplicateEmail':
            //       this.toastr.error(
            //         'Email is already taken.',
            //         'Registration Failed.'
            //       );
            //       break;

            //     default:
            //       this.toastr.error('Contact Support.', 'Registration Failed.');
            //       console.log(x);
            //   }
            // });
          } else {
            console.log('Error:', err);
          }
        },
      });
    }
  }

  hasDisplayableError(controlName: string): boolean {
    const control = this.registerForm.get(controlName);

    return (
      Boolean(control?.invalid) &&
      (this.isSubmitted || Boolean(control?.touched) || Boolean(control?.dirty))
    );
  }
}
