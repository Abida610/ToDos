import { Global, Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CommonModuleModule } from './common-module/common-module.module';
import { TestModule } from './test/test.module';
import { TestService } from './test/test.service';
import { TestController } from './test/test.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ToDoEntity  } from './to-do/entities/to-do.entity';
import { ToDoModule } from './to-do/to-do.module';
import { TodoController } from './to-do/to-do.controller';
import { ToDoService } from './to-do/to-do.service';
@Module({
  imports: [TypeOrmModule.forRoot({
      type: 'postgres',  
      host: 'localhost',  
      port: 5432, 
      username: 'postgres', 
      password: 'maryem222',  
      database: 'dto',  
      entities: [ToDoEntity],  
      synchronize: true,  
      logging: true,  
    }),
    CommonModuleModule, TestModule, ToDoModule],
  controllers: [AppController, TestController],
  providers: [AppService, TestService],
})
export class AppModule {}
