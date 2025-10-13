import { FirstkeyPipe } from './../../shared/pipes/firstkey.pipe';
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
import { AuthService } from '../../shared/services/auth.service';
import { ToastrService } from 'ngx-toastr';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-registration',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, FirstkeyPipe, RouterLink],
  templateUrl: './registration.component.html',
  styles: ``,
})
export class RegistrationComponent implements OnInit {
  private formBuilder = inject(FormBuilder);
  isSubmitted: boolean = false;

  constructor(
    private authService: AuthService,
    private toastr: ToastrService,
    private router: Router
  ) {}

  ngOnInit(): void {
    if (this.authService.isLoggedIn()) {
      this.router.navigateByUrl('/dashboard');
    }
  }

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
      libraryId: ['', [Validators.required, Validators.pattern(/^\d+$/)]],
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

    // const libraryId = this.registerForm.get('libraryId')?.value;
    // if (!libraryId) {
    //   this.registerForm.controls.libraryId.setValue('0');
    // }

    if (this.registerForm.valid) {
      this.authService.registerUser(this.registerForm.value).subscribe({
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
          if (err.error.errors) {
            this.toastr.error(err.error.errors, 'Registration Failed.');
            //if the return response was in an Array of responses
            // err.error.errors.get((x: any) => {
            //   switch (x) {
            //     case x[0]:
            //       this.toastr.error(x[0], 'Registration Failed.');
            //       break;

            //     case x[1]:
            //       this.toastr.error(x[1], 'Registration Failed.');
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

// if (err.error) {
//             //the return response was a responses
//             this.toastr.error(err.error, 'Registration Failed.');
//           } else
