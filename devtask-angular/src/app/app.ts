import { Component, inject } from '@angular/core';
import { TaskFilterComponent } from './components/task-filter/task-filter.component';
import { TaskFormComponent } from './components/task-form/task-form.component';
import { TaskItemComponent } from './components/task-item/task-item.component';
import { TipoFiltro } from './interfaces/tarea.interface';
import { TaskManagerService } from './services/task-manager.service';

@Component({
  selector: 'app-root',
  imports: [TaskFormComponent, TaskFilterComponent, TaskItemComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  public taskManager = inject(TaskManagerService);

  public alCambiarFiltro(_filtro: TipoFiltro): void {}

  public alAlternarEstado(id: number): void {
    this.taskManager.cambiarEstado(id);
  }
}