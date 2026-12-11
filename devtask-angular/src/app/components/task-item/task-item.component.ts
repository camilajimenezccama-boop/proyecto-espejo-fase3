import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Tarea } from '../../interfaces/tarea.interface';

@Component({
  selector: 'app-task-item',
  templateUrl: './task-item.component.html',
  styleUrl: './task-item.component.css',
})
export class TaskItemComponent {
  @Input({ required: true }) tarea!: Tarea;
  @Output() alternarEstado = new EventEmitter<number>();

  public onCambiarEstado(): void {
    this.alternarEstado.emit(this.tarea.id);
  }
}