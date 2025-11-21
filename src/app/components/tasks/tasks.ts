import { Component, OnInit } from '@angular/core';
import { NgFor, JsonPipe } from '@angular/common';
import { Task } from '../../Task';
import { TaskService } from '../../services/task.service';
import { TaskItem } from '../task-item/task-item';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [NgFor, JsonPipe, TaskItem],
  templateUrl: './tasks.html',
  styleUrls: ['./tasks.css'],   // <-- FIXED
})
export class Tasks implements OnInit {

  tasks: Task[] = [];

  constructor(private taskService: TaskService) {}

  ngOnInit() {
    console.log("ngOnInit fired in Tasks");
    this.taskService.getTasks().subscribe(result => {
      console.log("result =", result);
      this.tasks = result;
    });
  }
}
