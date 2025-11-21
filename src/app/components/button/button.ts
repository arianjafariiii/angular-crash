import { NgStyle } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-button',
  imports: [NgStyle],
  standalone: true,
  templateUrl: './button.html',
  styleUrl: './button.css',
})
export class Button {
  @Input() color!: string;
  @Input() text!: string;
  @Output() btnClick = new EventEmitter();
  

  onClick () {
    this.btnClick.emit();
  }
} 
