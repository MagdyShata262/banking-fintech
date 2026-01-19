import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent {
  loginForm: FormGroup;

  constructor(private fb: FormBuilder) {
    // بناء النموذج مع قواعد التحقق
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      rememberMe: [false],
    });
  }

  onSubmit() {
    if (this.loginForm.valid) {
      console.log('بيانات تسجيل الدخول:', this.loginForm.value);
      // هنا يمكنك استدعاء خدمة الـ API للتحقق من المستخدم
    } else {
      this.loginForm.markAllAsTouched(); // لإظهار الأخطاء إذا حاول الإرسال وهو فارغ
    }
  }
}
