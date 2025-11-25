## Descripción del Proyecto

- API REST mínima en NestJS + Typescript para gestionar tareas: crear, listar, buscar, actualizar y eliminar.
- Almacenamiento en memoria (array) para desarrollo y pruebas rápidas.

## Instalación y Ejecución

- Clonar:

```bash
git clone <url-del-repo>
cd task-ia
```

 - Si no tenés `pnpm` y solo usás `npm`, instalá `pnpm` globalmente:

```bash
npm install -g pnpm
```

 - Instalar dependencias (usa `pnpm` en este repo):

```bash
pnpm install
```

- Ejecutar en desarrollo:

```bash
pnpm run start:dev
```

- Comandos útiles:

```bash
pnpm test
pnpm run build
```

Corriendo en:

```
http://localhost:3000/task
```

## Herramientas y Modelos Utilizados

- Herramienta (asistente): GitHub Copilot
- Modelo: GPT-5 mini

## Proceso de Interacción con la IA

Se trabajó iterativamente con prompts orientados a tarea y contexto. A continuación, ejemplos reales usados y por qué funcionaron.

- Prompt 1:
  - Texto: "Generame un `settings.json` para `.vscode` que muestre iconos de NestJS con la extensión Symbols y material-icon-theme."
  - Por qué fue efectivo: especifica archivo y objetivo; permitió una configuración reproducible.
  - Aplicación: se generó `.vscode/settings.json` con `workbench.iconTheme` y `material-icon-theme.activeIconPack`.

- Prompt 2:
  - Texto: "Haceme un generador de ids de tipo number para la creación de una nueva task en `TaskService`."
  - Por qué fue efectivo: define claramente la función y el archivo. Inicialmente propuso contador secuencial; se pidió robustecerlo.
  - Aplicación: se implementó `generateUniqueId()` con `usedIds` para evitar colisiones.

- Prompt 3:
  - Texto: "Implementa `findOne`, `update` y `remove` para `TaskService` — `findOne` debe lanzar 404 si no existe; `update` busca antes y aplica cambios; `remove` devuelve la tarea eliminada."
  - Por qué fue efectivo: describe comportamiento esperado y errores HTTP; permitió implementación directa y refactors.
  - Aplicación: se añadieron `NotFoundException`, validaciones y refactors para reutilizar `findOne`.

## Reflexión sobre la Utilidad

- Utilidad principal: generación rápida, propuestas de diseño y refactors (ahorró tiempo en la implementación inicial).

### Manejo de "Alucinaciones"

- Ejemplo: se sugirió inicialmente que `Symbols` no soportaba iconos Nest específicos; el usuario confirmó que sí. La corrección se hizo validando la configuración real y ajustando `material-icon-theme.activeIconPack` y `symbols.files.associations`.
- Práctica recomendada: validar siempre con la documentación o la configuración del proyecto antes de aplicar cambios que dependan de extensiones externas.

## Ejemplos de Prompts (rol/contexto/formato)

- "Eres un desarrollador NestJS. En `src/task/task.service.ts` implementa `findOne(id:number)` que retorne la tarea o lance `NotFoundException` con mensaje en español." — Resultado: implementación clara y manejos 404.
- "Refactoriza `remove` para usar la tarea devuelta por `findOne` y evitar doble búsqueda." — Resultado: código más limpio y eficiente.
- "Añade comentarios breves y claros en español a cada método del servicio." — Resultado: documentación inline entendible por cualquiera.
