import { Component } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { AppRoutingModule } from "../../app.routes";
@Component({
  selector: 'app-header',
  standalone:true,
  imports: [MatToolbarModule, AppRoutingModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {}
