import { Routes } from '@angular/router';
import { TicTacToeComponent } from './components/tic-tac-toe/tic-tac-toe.component';
import { HomeComponent } from './components/home/home.component';
import { ChainReactionComponent } from './components/chain-reaction/chain-reaction.component';

export const routes: Routes = [
    {
        path: '',
        redirectTo: '/games',
        pathMatch: 'full'
    },
    {
        path: 'games',
        component: HomeComponent
    },
    {
        path: 'tic-tac-toe',
        component: TicTacToeComponent
    },
    {
        path: 'chain-reaction',
        component: ChainReactionComponent
    },
    {
        path: '**',
        redirectTo: '/games?err=404',
        pathMatch: 'full'
    },
];
