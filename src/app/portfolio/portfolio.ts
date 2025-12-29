import { Component } from '@angular/core';

@Component({
  selector: 'app-portfolio',
  imports: [],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.css',
})
export class Portfolio {
imgs: {id:number, imgSrc:string}[]=[
  {id:0, imgSrc:'./poert1.png'},
  {id:1, imgSrc:'./port2.png'},
  {id:2, imgSrc:'./port3.png'},
  {id:3, imgSrc:'./poert1.png'},
  {id:4, imgSrc:'./port2.png'},
  {id:5, imgSrc:'./port3.png'},
];

imgSelected: string='';
isModalShowed: boolean=false;

onSelect(img:string){
  this.isModalShowed=true;
this.imgSelected = img
}

closeModal(e:PointerEvent,img:HTMLImageElement){
  
  if (e.target != img) {
    this.isModalShowed=false;
  }
}
}
