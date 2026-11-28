import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-login-page',
  styleUrl: './login-page.component.scss',
  templateUrl: './login-page.component.html',
})
export class LoginPage {
  private readonly auth = inject(AuthService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly form = inject(FormBuilder).nonNullable.group({
    user: ['', Validators.required],
    password: ['', Validators.required],
  });
  readonly errorMessage = signal('');

  onSubmit(): void {
    const { user, password } = this.form.getRawValue();

    if (!this.auth.login(user, password)) {
      this.errorMessage.set('Usuario o contraseña incorrectos.');
      return;
    }

    this.errorMessage.set('');
    const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') ?? '/personajes';
    this.router.navigateByUrl(returnUrl);
  }
}