import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Games } from '../../data/games.data';

@Component({
  standalone: true,
  selector: 'app-chain-reaction',
  templateUrl: './chain-reaction.component.html',
  styleUrls: ['./chain-reaction.component.css'],
  imports: [CommonModule, FormsModule]
})
export class ChainReactionComponent implements OnInit {

  constructor() { }
  rowsCount = 10;
  colsCount = 10;
  playersCount = 2;
  rowCols: { value: number, playerColor?: string }[][] = [[{ value: 0 }]];
  gameStarted = false;
  playersColors:string[] = [];
  currentPlayerColorIndex: number = 0;


  ngOnInit() {
    this.buildGrid();
  }

  buildGrid(){
    if(this.rowsCount > 20 || this.rowsCount <= 0){
      this.rowsCount = 10;
    }
    if(this.colsCount > 20 || this.colsCount <= 0){
      this.colsCount = 10;
    }
    if(this.playersCount > 10 || this.playersCount <= 2){
      this.playersCount = 2;
    }
    this.rowCols = Array(this.rowsCount)
    .fill([])
    .map(() => Array(this.colsCount).fill({value: 0}).map(() => ({ value: 0 })));
    this.playersColors = Games.getColors(this.playersCount);
  }
  
  startGame(){
    this.gameStarted = true;
  }
  
  colClicked(rowIndex: number, colIndex: number){
    if(!this.gameStarted || (this.playersColors[this.currentPlayerColorIndex] !== this.rowCols[rowIndex][colIndex].playerColor && this.rowCols[rowIndex][colIndex].playerColor)) return;
    this.incrementColCount(rowIndex, colIndex);
    this.switchUser();
  }
  
  incrementColCount(rowIndex: number, colIndex: number){
    if(typeof this.rowCols[rowIndex][colIndex].value === 'number'){
      if((rowIndex === 0 && colIndex === 0) || (rowIndex === 0 && colIndex === this.colsCount-1) || (colIndex === 0 && rowIndex === this.rowsCount-1) || (colIndex === this.colsCount - 1 && rowIndex === this.rowsCount-1 )){ // corner
        if(this.rowCols[rowIndex][colIndex].value <= 1){
          this.rowCols[rowIndex][colIndex].value+=1;
          this.rowCols[rowIndex][colIndex].playerColor = this.playersColors[this.currentPlayerColorIndex];
        }
        if(this.rowCols[rowIndex][colIndex].value == 2){
          this.burst({
            directions: {
              bottom: (rowIndex === 0 && colIndex === 0) || (rowIndex === 0 && colIndex === this.colsCount-1), 
              left: (rowIndex === 0 && colIndex === this.colsCount-1) || (colIndex === this.colsCount - 1 && rowIndex === this.rowsCount-1 ), 
              right: (rowIndex === 0 && colIndex === 0) || (colIndex === 0 && rowIndex === this.rowsCount-1), 
              top: (colIndex === 0 && rowIndex === this.rowsCount-1) || (colIndex === this.colsCount - 1 && rowIndex === this.rowsCount-1 )
            }, 
            indexes: { colIndex, rowIndex}
          });
        }
      }else if(rowIndex === 0 || colIndex === 0 || rowIndex === this.rowsCount-1 || colIndex === this.colsCount - 1){ //sides
        if(this.rowCols[rowIndex][colIndex].value <= 2){
          this.rowCols[rowIndex][colIndex].value+=1;
          this.rowCols[rowIndex][colIndex].playerColor = this.playersColors[this.currentPlayerColorIndex];
        }
        if(this.rowCols[rowIndex][colIndex].value == 3){
          this.burst({
            directions: {
              bottom: rowIndex === 0 || colIndex === this.colsCount - 1 || colIndex === 0, 
              left: rowIndex === 0 || colIndex === this.colsCount - 1 || rowIndex === this.rowsCount-1, 
              right: rowIndex === 0 || colIndex === 0 || rowIndex === this.rowsCount-1, 
              top: colIndex === 0 || rowIndex === this.rowsCount-1 || colIndex === this.colsCount - 1
            }, 
            indexes: { colIndex, rowIndex}
          });
        }
      }else { // Center
        if(this.rowCols[rowIndex][colIndex].value <= 3){
          this.rowCols[rowIndex][colIndex].value+=1;
          this.rowCols[rowIndex][colIndex].playerColor = this.playersColors[this.currentPlayerColorIndex];
        }
        if(this.rowCols[rowIndex][colIndex].value == 4){
          this.burst({directions: {bottom: true, left: true, right: true, top: true}, indexes: { colIndex, rowIndex}});
        }
      } 
    }
  }

  async burst(config: { directions: { top: boolean, left: boolean, bottom: boolean, right: boolean}, indexes: { colIndex: number, rowIndex: number}}){
    this.rowCols[config.indexes.rowIndex][config.indexes.colIndex].value = 0;
    this.rowCols[config.indexes.rowIndex][config.indexes.colIndex].playerColor = undefined;

    /************** */
    if(config.directions.top && config.indexes.rowIndex >= 1){
      await this.sleep(600);
      this.incrementColCount(config.indexes.rowIndex - 1, config.indexes.colIndex);
    }
    if(config.directions.left && config.indexes.colIndex >= 1){
      await this.sleep(600);
      this.incrementColCount(config.indexes.rowIndex, config.indexes.colIndex - 1);
    }
    if(config.directions.right && config.indexes.colIndex <= this.colsCount-2){
      await this.sleep(600);
      this.incrementColCount(config.indexes.rowIndex, config.indexes.colIndex + 1);
    }
    if(config.directions.bottom && config.indexes.rowIndex <= this.rowsCount-2){
      await this.sleep(600);
      this.incrementColCount(config.indexes.rowIndex + 1, config.indexes.colIndex);
    }
  }
  
  switchUser(){
    if(this.currentPlayerColorIndex < this.playersColors.length -1){
      this.currentPlayerColorIndex += 1;
    } else {
      this.currentPlayerColorIndex = 0;
    }
  }

  sleep(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
  
}
