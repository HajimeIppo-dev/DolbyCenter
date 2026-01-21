import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { homeRoutes } from '../routes/home.routes';
import { homeNaming } from '../constants/home.constants';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  constructor(
    private router : Router
  ){}

  //home Constants
  homeConst = homeNaming
  
  //routing
  routeToLogin(){
    this.router.navigate([
      homeRoutes.login
    ])
  }
}
