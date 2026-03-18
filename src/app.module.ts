import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { HealthModule } from './modules/health/health.module';
import { GameGateWay } from './realtime/gateways/game.gateway';
import { HealthController } from './modules/health/health.controller';
import { GameService } from './modules/game/game.service';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    HealthModule,
    // MongooseModule.forRoot(process.env.MONGODB_URI),
  ],
  controllers: [HealthController],
  providers: [GameService, GameGateWay],
})
export class AppModule {}
