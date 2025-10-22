import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule,CommonModule,  MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule],
    standalone:true,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  user:FormGroup;
  constructor(private fb:FormBuilder,private router:Router){
    this.user=this.fb.group({
      email:['',[Validators.required,Validators.email]],
      password:['',[Validators.required,Validators.minLength(8),Validators.pattern('(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[$@$!%*?&])[A-Za-z\d$@$!%*?&].{8,}')]]
    })
  }

  getPasswordErrors() {
    const password = this.user.get('password');
    if (password?.errors && password.touched) {
      if (password.errors['required']) return 'Password is required';
      if (password.errors['minlength']) return 'Password must be at least 8 characters';
      if (password.errors['pattern']) {
        const value = password.value;
        if (!/(?=.*[a-z])/.test(value)) return 'Password must contain at least one lowercase letter';
        if (!/(?=.*[A-Z])/.test(value)) return 'Password must contain at least one uppercase letter';
        if (!/(?=.*[0-9])/.test(value)) return 'Password must contain at least one number';
        if (!/(?=.*[$@$!%*?&])/.test(value)) return 'Password must contain at least one special character';
      }
    }
    return '';
  }
login(){
  console.log(this.user.value);
  let token=this.user.value.email+'_token';

  localStorage.setItem('token',token);
   this.router.navigate(['dashboard']);
}

}
