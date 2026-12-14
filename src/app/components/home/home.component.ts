import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Games } from '../../data/games.data';

@Component({
  standalone: true,
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  imports: [CommonModule, RouterModule]
})
export class HomeComponent implements OnInit {

  private route = inject(ActivatedRoute);
  games = Games.getAll();

  is404 = false;
  isMaintenance = false;
  gameName?: string;

  ngOnInit() {
    this.route.queryParamMap.subscribe((param) => {
      this.is404 = param.get('err') == '404';
      this.isMaintenance = param.get('err') == 'maintenance';
      this.gameName = param.get('game') ?? undefined;
    });
  }

}
