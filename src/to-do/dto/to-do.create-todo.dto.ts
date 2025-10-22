import { IsNotEmpty, MinLength, MaxLength, IsEnum, IsNumber, IsAlpha } from 'class-validator';
import { StatusEnum } from '../to-do.status.enum';  
import { ErrorMessages } from '../to-do.errors-messages';

export class CreateTodoDto {
  @IsNotEmpty({ message: ErrorMessages.NAME_REQUIRED })
  @MinLength(3, { message: ErrorMessages.NAME_REQUIRED })
  @MaxLength(10, { message: ErrorMessages.NAME_REQUIRED })
  name: string;

  @IsNotEmpty({ message: ErrorMessages.DESCRIPTION_REQUIRED })
  @MinLength(10, { message: ErrorMessages.DESCRIPTION_REQUIRED })
  description: string;

  @IsEnum(StatusEnum, { message: ErrorMessages.STATUS_INVALID })
  status: StatusEnum;
  
  userId: string;

}
