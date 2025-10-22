import { Component } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { MatToolbar, MatToolbarRow } from '@angular/material/toolbar';
import { trigger, state, style, transition, animate } from '@angular/animations';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
@Component({
  selector: 'app-dashboard',
  imports: [MatToolbar,MatToolbarRow,MatIcon,RouterLink,RouterOutlet],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
  animations: [
    trigger('slideInOut', [
      state('show',style({
       display:'block',
       transform: 'translateX(+0%)'
      }
    )
      ),
      state('hide', style({
        display:'none',
        transform: 'translateX(-20%)'
      })),
      transition('show <=> hide', [animate('700ms ease-in')])
    ])

  ]
})
export class DashboardComponent {
isMenuOpen:boolean=false;
constructor(private router:Router){}
toggleMenu(){
  this.isMenuOpen=!this.isMenuOpen;
}
menu(){
  this.isMenuOpen=!this.isMenuOpen;
}
logout(){
  localStorage.removeItem('token');
  this.router.navigate(['']);
  console.log('logged out');
}
}
