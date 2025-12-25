import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TsRestModule } from '@ts-rest/nest';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [TsRestModule.register({ isGlobal: true }), UsersModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
