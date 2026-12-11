import { Component, inject } from '@angular/core';
import { Prioridad } from '../../interfaces/tarea.interface';
import { TaskManagerService } from '../../services/task-manager.service';

@Component({
  selector: 'app-task-form',
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.css',
})
export class TaskFormComponent {
  private taskManager = inject(TaskManagerService);

  public titulo = '';
  public prioridad: Prioridad = 'Media';

  public onSubmit(event: Event, inputTitulo: HTMLInputElement, selectPrioridad: HTMLSelectElement): void {
    event.preventDefault();
    const valorTitulo = inputTitulo.value.trim();
    const valorPrioridad = selectPrioridad.value as Prioridad;

    if (!valorTitulo) {
      return;
    }

    this.taskManager.agregarTarea(valorTitulo, valorPrioridad);
    inputTitulo.value = '';
    selectPrioridad.value = 'Media';
    this.titulo = '';
    this.prioridad = 'Media';
  }
}