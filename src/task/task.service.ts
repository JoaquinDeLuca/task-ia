import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { Task } from './entities/task.entity';

@Injectable()
export class TaskService {
    // Lista en memoria de tareas
    private tasks: Task[] = [];
    // Conjunto de IDs usados para evitar colisiones
    private usedIds: Set<number> = new Set();

    /**
     * Genera un ID numérico aleatorio y único dentro de este servicio.
     * - Reintenta si ya existe (protección contra colisiones)
     * - Almacena el ID en `usedIds` para futuras comprobaciones
     */
    private generateUniqueId(): number {
        let id: number;
        do {
            id = Math.floor(Math.random() * Number.MAX_SAFE_INTEGER);
        } while (this.usedIds.has(id));

        this.usedIds.add(id);
        return id;
    }

    /**
     * Crea una nueva tarea
     * - Asigna un ID único
     * - Inserta la tarea en el array `tasks`
     * - Retorna la tarea creada
     */
    create(createTaskDto: CreateTaskDto) {
        const newTask: Task = {
            id: this.generateUniqueId(),
            ...createTaskDto,
        };

        this.tasks.push(newTask);

        return newTask;
    }

    /**
     * Devuelve todas las tareas almacenadas
     */
    findAll() {
        return this.tasks;
    }

    /**
     * Busca y devuelve una tarea por `id`.
     * - Si no existe, lanza `NotFoundException` (HTTP 404) con mensaje claro.
     */
    findOne(id: number) {
        const task = this.tasks.find((task) => task.id === id);

        if (!task) {
            throw new NotFoundException(
                `Tarea con ID: ${id} no encontrada o inexistente`,
            );
        }

        return task;
    }

    /**
     * Actualiza una tarea existente:
     * - Busca la tarea por `id` y lanza 404 si no existe
     * - Aplica los cambios recibidos y retorna la tarea actualizada
     */
    update(id: number, updateTaskDto: UpdateTaskDto) {
        // Reutiliza `findOne` para validar existencia y obtener la tarea
        const task = this.findOne(id);
        Object.assign(task, updateTaskDto);
        return task;
    }

    /**
     * Elimina una tarea por `id`:
     * - Busca el índice, lanza 404 si no existe
     * - Remueve la tarea del array y libera el ID en `usedIds`
     * - Retorna la tarea eliminada
     */
    remove(id: number) {
        // Obtiene la tarea (o lanza NotFoundException si no existe)
        const task = this.findOne(id);

        // Elimina la tarea usando el objeto devuelto (evita buscar por id nuevamente)
        const idx = this.tasks.indexOf(task);
        if (idx === -1) {
            // Caso muy raro: la referencia no está en el array
            throw new NotFoundException(
                `Tarea con ID: ${id} no encontrada o inexistente`,
            );
        }

        this.tasks.splice(idx, 1);

        this.usedIds.delete(id);

        return task;
    }
}
