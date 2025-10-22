import { Module, Type } from '@nestjs/common';
import { TodoController } from './to-do.controller';
import { ToDoService } from './to-do.service';
import { ToDoEntity } from './entities/to-do.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
    imports: [TypeOrmModule.forFeature([ToDoEntity])],
    providers: [ToDoService],
    controllers: [TodoController],
    exports: [ToDoService],
})
export class ToDoModule {
    
}

