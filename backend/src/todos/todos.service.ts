import { Injectable, NotFoundException } from '@nestjs/common';
import { Todo } from './entities/todo.entity';
import { v4 as uuidv4 } from 'uuid';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';

@Injectable()
export class TodosService {
  private todos: Todo[] = [];

  findAll(): Todo[] {
    return this.todos;
  }

  create(createDto: CreateTodoDto): Todo {
    const todo = new Todo({
      id: uuidv4(),
      title: createDto.title,
      description: createDto.description ?? null,
      completed: false,
      createdAt: new Date().toISOString()
    });
    this.todos.push(todo);
    return todo;
  }

  findOne(id: string): Todo {
    const t = this.todos.find(x => x.id === id);
    if (!t) throw new NotFoundException(`Todo with id ${id} not found`);
    return t;
  }

  update(id: string, updateDto: UpdateTodoDto): Todo {
    const todo = this.findOne(id);
    if (typeof updateDto.title !== 'undefined') todo.title = updateDto.title;
    if (typeof updateDto.description !== 'undefined') todo.description = updateDto.description;
    if (typeof updateDto.completed !== 'undefined') todo.completed = updateDto.completed;
    return todo;
  }

  remove(id: string): void {
    const idx = this.todos.findIndex(x => x.id === id);
    if (idx === -1) throw new NotFoundException(`Todo with id ${id} not found`);
    this.todos.splice(idx, 1);
  }

  clearAll() {
    this.todos = [];
  }
}
