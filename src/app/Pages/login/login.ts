import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { LoginService } from '../../Core/Services/login';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login implements OnInit {

  private router = inject(Router);
  private loginService = inject(LoginService);
  private toastr = inject(ToastrService);

  email!:string;
  password!:string;

 ngOnInit(): void {
    if(this.loginService.isLoggedIn){
      this.router.navigate(["/home"]);
    };
  }

  onSubmit(){
    if(!this.email || !this.password){
      
      this.toastr.error("Please enter valid email and password" , "Login Failed");
      return ;
    }else{
      this.loginService.login(this.email , this.password);
      this.toastr.success("Login Successful" , "Welcome Back!");
      this.router.navigate(['/browse']);
    }

  }
}
