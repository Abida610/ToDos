import { Module } from '@nestjs/common';
import { TestService } from './test.service';
import { CommonModuleModule } from 'src/common-module/common-module.module';
import { TestController } from './test.controller';
@Module({
  imports: [CommonModuleModule],
  providers: [TestService],
  controllers: [TestController]
})
export class TestModule {}
