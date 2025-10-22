// todo.service.ts
import { Injectable,NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ToDoEntity } from './entities/to-do.entity';
import { CreateTodoDto } from './dto/to-do.create-todo.dto';
import { UpdateTodoDto } from './dto/to-do.update-todo.dto';
import { StatusEnum } from './to-do.status.enum';

@Injectable()
export class ToDoService {
  constructor(
    @InjectRepository(ToDoEntity)
    private todoRepository: Repository<ToDoEntity>,
  ) {}

/*
  async addTodo(name: string, description: string, status: string): Promise<ToDoEntity> {
    const todo = new ToDoEntity();
    todo.name = name;
    todo.description = description;
    todo.status = status as any; 
    return this.todoRepository.save(todo); 
  }*/
    async addTodo(tdto: CreateTodoDto): Promise<ToDoEntity> {
    const todo = this.todoRepository.create(tdto);
    return this.todoRepository.save(todo);
  }
    async updateTodo(id: number, updateDto: UpdateTodoDto): Promise<ToDoEntity> {
    const todo = await this.todoRepository.findOne({ where: { id } });
    if (!todo) {
      throw new NotFoundException(`Todo with id ${id} not found`);
    }
    Object.assign(todo, updateDto);
    await this.todoRepository.save(todo);
    return todo;
  }
  async deleteTodo(id: number): Promise<void> {
    const todo = await this.todoRepository.findOne({ where: { id } });

    if (!todo) {
      throw new NotFoundException(`Todo with id ${id} not found`);
    }

    await this.todoRepository.softRemove(todo);
}
    async restoreTodo(id: number): Promise<void> {
  const todo = await this.todoRepository.findOne({
    where: { id },
    withDeleted: true, 
  });

  if (!todo) {
    throw new NotFoundException(`Todo with id ${id} not found`);
  }

  await this.todoRepository.restore(id); 
}
  async countByStatus(): Promise<Record<string, number>> {
        const qb = this.todoRepository.createQueryBuilder('todo')
            .select('todo.status', 'status')
            .addSelect('COUNT(todo.id)', 'count')
            .groupBy('todo.status');

        const rows = await qb.getRawMany();
        const result: Record<string, number> = {};
        Object.values(StatusEnum).forEach(s => result[s] = 0);
        rows.forEach(r => {
            result[r.status] = parseInt(r.count, 10);
        });
        return result;
    }
    /*async getAllTodos(): Promise<ToDoEntity[]> {
    return this.todoRepository.find();  
  }*/
 async getAllTodos(filters: { name?: string; description?: string; status?: string }): Promise<ToDoEntity[]> {
    const { name, description, status } = filters;
    const qb = this.todoRepository.createQueryBuilder('todo');

    if (name) {
        qb.andWhere('todo.name LIKE :name', { name: `%${name}%` });
    }
    if (description) {
        qb.andWhere('todo.description LIKE :description', { description: `%${description}%` });
    }
    if (status) {
        qb.andWhere('todo.status = :status', { status });
    }

    return qb.getMany();
}
    async getTodoById(id: number): Promise<ToDoEntity> {
    const todo = await this.todoRepository.findOne({ where: { id } });
    if (!todo) {
      throw new NotFoundException(`Todo with id ${id} not found`);
    }
    return todo;
  }
  
}
