import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-tic-tac-toe',
  templateUrl: './tic-tac-toe.component.html',
  styleUrls: ['./tic-tac-toe.component.css'],
  imports: [CommonModule, RouterModule]
})
export class TicTacToeComponent implements OnInit {

  readonly players:[string, string] = [
    'Player 1',
    'Player 2'
  ];

  currentPlayer: (typeof this.players)[number] = this.players[0];
  winnerPlayer?: (typeof this.players)[number];
  successCols?: [number, number][];
  
  ticTacToeRowCols: ((typeof this.players)[number] | undefined)[][] = [
    [
      undefined , undefined , undefined 
    ],
    [
      undefined , undefined , undefined 
    ],
    [
      undefined , undefined , undefined 
    ],
  ];

  readonly ticTacToeRowColsDefault: (typeof this.ticTacToeRowCols) = JSON.parse(JSON.stringify(this.ticTacToeRowCols));

  config = {
    showResetButton: false
  }
  
  ngOnInit() {
  }

  toggleValue(colIndex: number, rowIndex: number ){
    if(!this.successCols){
      if(!this.ticTacToeRowCols[rowIndex][colIndex]){
        this.config.showResetButton = true;
        this.ticTacToeRowCols[rowIndex][colIndex] = this.currentPlayer;
        const gameStatus = this.checkGameOver(colIndex, rowIndex)
        if(!gameStatus.gameOver){
          this.togglePlayer();
        }
      }
    }else {
      this.resetGame();
    }
  }

  checkGameOver(colIndex: number, rowIndex: number) {
    console.clear();
    console.log('checkGameOverHorizontal:', this.checkGameOverHorizontal(colIndex, rowIndex));
    console.log('checkGameOverVertical:', this.checkGameOverVertical(colIndex, rowIndex));
    console.log('checkGameOverCross:', this.checkGameOverCross(colIndex, rowIndex));
    const vertical = this.checkGameOverVertical(colIndex, rowIndex);
    if(vertical){
      this.successCols = vertical.matchedIndex;
      this.winnerPlayer = vertical.player;
      this.currentPlayer = vertical.player;
    }
    const horizontal = this.checkGameOverHorizontal(colIndex, rowIndex);
    if(horizontal){
      this.successCols = horizontal.matchedIndex;
      this.winnerPlayer = horizontal.player;
      this.currentPlayer = horizontal.player;
    }
    const cross = this.checkGameOverCross(colIndex, rowIndex);
    if(cross){
      this.successCols = cross.matchedIndex;
      this.winnerPlayer = cross.player;
      this.currentPlayer = cross.player;
    }
    if(vertical || horizontal || cross){
      return { gameOver: true };
    }
    return { gameOver: false };
  }

  checkGameOverCross(colIndex: number, rowIndex: number) {
    let matchedAD: (typeof this.successCols) = [];
    let matchedBC: (typeof this.successCols) = [];
    for (let index = 0; index < 3; index++) {
      const indexedValue1 = this.ticTacToeRowCols[index][index];
      if(indexedValue1 === this.currentPlayer){
        matchedAD.push([index, index]);
      }
      const indexedValue2 = this.ticTacToeRowCols[index][2-index];
      if(indexedValue2 === this.currentPlayer){
        matchedBC.push([index, 2-index]);
      }
    }
    if(matchedAD.length === 3) {
      return {player: this.currentPlayer, matchedIndex: matchedAD};
    }
    if(matchedBC.length === 3) {
      return {player: this.currentPlayer, matchedIndex: matchedBC};
    }
    return false;
  }

  checkGameOverHorizontal(colIndex: number, rowIndex: number) {
    let matched: (typeof this.successCols) = [];
    for (let index = 0; index < 3; index++) {
      const indexedValue = this.ticTacToeRowCols[rowIndex][index];
      if(indexedValue === this.currentPlayer){
        matched.push([index, rowIndex]);
      }
    }
    if(matched.length === 3) {
      return {player: this.currentPlayer, matchedIndex: matched};
    }
    return false;
  }

  checkGameOverVertical(colIndex: number, rowIndex: number) {
    let matched: (typeof this.successCols) = [];
    for (let index = 0; index < 3; index++) {
      const indexedValue = this.ticTacToeRowCols[index][colIndex];
      if(indexedValue === this.currentPlayer){
        matched.push([colIndex, index]);
      }
    }
    if(matched.length === 3) {
      return {player: this.currentPlayer, matchedIndex: matched};
    }
    return false;
  }
  
  togglePlayer(){
    if(this.currentPlayer === this.players[0]){
      this.currentPlayer = this.players[1]
    } else {
      this.currentPlayer = this.players[0]
    }
  }

  resetGame() {
    this.ticTacToeRowCols = JSON.parse(JSON.stringify(this.ticTacToeRowColsDefault));
    this.config.showResetButton = false;
    this.successCols = undefined;
    this.winnerPlayer = undefined;
  }

  isCellSuccess(colIndex: number, rowIndex: number): boolean {
    if (!this.successCols) return false;
  
    for (const col of this.successCols) {
      if (col[0] === colIndex && col[1] === rowIndex) {
        return true;
      }
    }
  
    return false;
  }
}
