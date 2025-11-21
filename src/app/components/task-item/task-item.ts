import { Component, Input } from '@angular/core';
import { Task } from '../../Task';

@Component({
  selector: 'app-task-item',
  standalone: true,                     // <-- REQUIRED
  imports: [],                          // <-- OK
  templateUrl: './task-item.html',
  styleUrls: ['./task-item.css'],       // <-- FIXED
})
export class TaskItem {
  @Input() task!: Task;
}
