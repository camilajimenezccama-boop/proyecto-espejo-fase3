import { Component, EventEmitter, inject, Output } from '@angular/core';
import { TipoFiltro } from '../../interfaces/tarea.interface';
import { TaskManagerService } from '../../services/task-manager.service';

@Component({
  selector: 'app-task-filter',
  templateUrl: './task-filter.component.html',
  styleUrl: './task-filter.component.css',
})
export class TaskFilterComponent {
  private taskManager = inject(TaskManagerService);

  public readonly filtros: TipoFiltro[] = ['Todas', 'Pendientes', 'Completadas'];

  @Output() filtroCambiado = new EventEmitter<TipoFiltro>();

  public esActivo(filtro: TipoFiltro): boolean {
    return this.taskManager.getFiltroActual() === filtro;
  }

  public seleccionarFiltro(filtro: TipoFiltro): void {
    this.taskManager.cambiarFiltro(filtro);
    this.filtroCambiado.emit(filtro);
  }
}