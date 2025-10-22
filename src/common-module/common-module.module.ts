import { Global, Module } from '@nestjs/common';
@Global()
@Module({
    providers: [
        {
            provide: 'UUID_GENERATOR',
            useFactory: async () => { const { v4: uuidv4 } = await import('uuid');
        return uuidv4;},
        }
    ],
    exports: ['UUID_GENERATOR'],
})
export class CommonModuleModule {}
