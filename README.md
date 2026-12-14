# DevTask — Fase 3 (Angular Standalone)

Aplicación de gestión de tareas refactorizada desde JavaScript Vanilla (Fase 1) y TypeScript estricto (Fase 2) hacia una arquitectura moderna en Angular Standalone, centralizando el estado con servicios y evitando cualquier manipulación manual del DOM.

![Build Status](https://img.shields.io/badge/build-passing-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)

## Tabla de contenidos

- [Características](#características)
- [Requisitos](#requisitos)
- [Instalación](#instalación)
- [Uso](#uso)
- [Configuración](#configuración)
- [Contribuir](#contribuir)
- [Licencia](#licencia)

## Características

- Servicio centralizado `TaskManagerService` con estado privado (`tareas` y `filtroActual`) y métodos inmutables (`getTareas()`, `agregarTarea()`, `cambiarEstado()` y `cambiarFiltro()`)
- Arquitectura modular con componentes standalone (`App`, `TaskFormComponent`, `TaskFilterComponent` y `TaskItemComponent`) y comunicación mediante `@Input()` y `@Output()`
- Plantillas declarativas con interpolación, property binding (`[class.completada]`) y control de flujo moderno (`@if`, `@else`, `@for` con `track` y `@empty`) sin manipulación directa del DOM

## Requisitos

- Node.js >= 18.0
- npm >= 9.0
- Angular CLI (`@angular/cli`) instalado globalmente

## Instalación

Accede a la carpeta del proyecto e instala las dependencias:

```bash
cd devtask-angular
npm install
```

## Uso

Inicia el servidor de desarrollo en `http://localhost:4200/` o compila el proyecto para comprobar que no haya errores:

```bash
ng serve
```

Para compilar la aplicación:

```bash
ng build
```

## Configuración

El proyecto no requiere archivo `.env` para funcionar en local y se configura principalmente mediante `angular.json` y `tsconfig.json`.

| Archivo / Parámetro | Descripción | Valor / Estado |
|---|---|---|
| `tsconfig.json` (`strict`) | Compilación estricta de TypeScript sin uso de `any` | `true` |
| `angular.json` | Configuración del espacio de trabajo, rutas y estilos de Angular CLI | Configurado por CLI |

## Contribuir

Las contribuciones son bienvenidas. Por favor:

1. Haz fork del repositorio
2. Crea una rama (`git checkout -b feature/nueva-funcionalidad`)
3. Haz commit (`git commit -m 'Añadir nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## Licencia

Distribuido bajo la licencia MIT. Ver `LICENSE` para más información.
