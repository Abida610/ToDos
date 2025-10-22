import { PartialType } from '@nestjs/mapped-types';
import { CreateTodoDto } from './to-do.create-todo.dto';
import { IsEnum } from 'class-validator';
import { StatusEnum } from '../to-do.status.enum'; 
import { ErrorMessages } from '../to-do.errors-messages';

export class UpdateTodoDto extends PartialType(CreateTodoDto) {
  
  @IsEnum(StatusEnum, { message: ErrorMessages.STATUS_INVALID })
  status?: StatusEnum;
}
