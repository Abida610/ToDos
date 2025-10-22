import { Query,Controller,Req, Post,Patch, Body ,  ForbiddenException,Param, Delete, Get} from '@nestjs/common';
import { ToDoService } from './to-do.service';
import { CreateTodoDto } from './dto/to-do.create-todo.dto';
import { UpdateTodoDto } from './dto/to-do.update-todo.dto';
import { ToDoEntity } from './entities/to-do.entity';   
import { StatusEnum } from './to-do.status.enum';
import { Request } from 'express';
@Controller('todos')
export class TodoController {
  constructor(private readonly todoService: ToDoService) {}

 
  @Post()
  async addTodo(@Req() req,@Body() createTodoDto: CreateTodoDto): Promise<ToDoEntity> {
    const userId = req['userId'];
    console.log('✅ userId injecté par le middleware :', userId);
    createTodoDto.userId = userId;
    return this.todoService.addTodo(createTodoDto);
  }
  @Patch(':id')
  async updateTodo(
    @Req() req,
    @Param('id') id: number,
    @Body() updateDto: UpdateTodoDto,
  ): Promise<ToDoEntity> {
    const userId = req['userId'];
    const todo= await this.todoService.getTodoById(id);
    if (todo.userId !== userId) {
      throw new ForbiddenException('Vous ne pouvez pas modifier ce todo');
    }
    return this.todoService.updateTodo(id, updateDto);
  }
  @Delete(':id')
  async deleteTodo(@Req() req,@Param('id') id: number): Promise<void> {
    const userId = req['userId'];
    const todo = await this.todoService.getTodoById(id);
    if ( todo.userId !== userId) {
      throw new ForbiddenException('Vous ne pouvez pas supprimer ce todo');
    }
    return this.todoService.deleteTodo(id);
  }
  @Patch('restore/:id')
  
  async restoreTodo(@Param('id') id: number): Promise<void> {
    return this.todoService.restoreTodo(id);
  }
  @Get('count-by-status')
    countByStatus() {
        return this.todoService.countByStatus();
    }
    @Get()
  async getAllTodos(  
    @Query('name') name?: string,         
    @Query('description') description?: string,
    @Query('status') status?: string,
  ): Promise<ToDoEntity[]> {
    return this.todoService.getAllTodos(
      { name, description, status }
    );
  }
  @Get(':id')
  async getTodoById(@Param('id') id: number): Promise<ToDoEntity> {
    return this.todoService.getTodoById(id);
  }

}