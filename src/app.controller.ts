import { Controller, Get } from '@nestjs/common';

@Controller('health')
export class AppController {
  @Get('/health')
  health() {
    return { status: 'ok' };
  }
}
