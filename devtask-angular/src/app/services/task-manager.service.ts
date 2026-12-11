import { Injectable } from '@angular/core';
import { Prioridad, Tarea, TipoFiltro } from '../interfaces/tarea.interface';

@Injectable({
  providedIn: 'root',
})
export class TaskManagerService {
  private tareas: Tarea[] = [
    { id: 1, titulo: 'Aprender la sintaxis de ES6', prioridad: 'Alta', completada: true },
    { id: 2, titulo: 'Dominar la asincronía y Fetch', prioridad: 'Media', completada: false },
    { id: 3, titulo: 'Migrar el proyecto a Angular', prioridad: 'Baja', completada: false },
  ];

  private filtroActual: TipoFiltro = 'Todas';
  public cargando = true;

  constructor() {
    setTimeout(() => {
      this.cargando = false;
    }, 1500);
  }

  public getTareas(): Tarea[] {
    if (this.filtroActual === 'Pendientes') {
      return this.tareas.filter((t) => !t.completada);
    }
    if (this.filtroActual === 'Completadas') {
      return this.tareas.filter((t) => t.completada);
    }
    return this.tareas;
  }

  public getFiltroActual(): TipoFiltro {
    return this.filtroActual;
  }

  public agregarTarea(titulo: string, prioridad: Prioridad): void {
    const limpio = titulo.trim();
    if (!limpio) {
      return;
    }

    const nuevaTarea: Tarea = {
      id: Date.now(),
      titulo: limpio,
      prioridad,
      completada: false,
    };

    this.tareas = [...this.tareas, nuevaTarea];
  }

  public cambiarEstado(id: number): void {
    this.tareas = this.tareas.map((t) =>
      t.id === id ? { ...t, completada: !t.completada } : t
    );
  }

  public cambiarFiltro(nuevoFiltro: TipoFiltro): void {
    this.filtroActual = nuevoFiltro;
  }
}