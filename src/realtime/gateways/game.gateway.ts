import {
  ConnectedSocket,
  MessageBody,
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { GameService } from 'src/modules/game/game.service';

@WebSocketGateway({
  cors: true,
})
export class GameGateWay implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  constructor(private readonly gameService: GameService) {}

  // when user connects
  handleConnection(client: Socket) {
    console.log('User connected:', client.id);
  }

  // when user disconnects
  handleDisconnect(client: Socket) {
    console.log('User disconnected:', client.id);
  }

  // Join table
  @SubscribeMessage('joinTable')
  handleJoinTable(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { tableId: string; userId: string },
  ) {
    const players = this.gameService.joinTable(data.tableId, {
      userId: data.userId,
      socketId: client.id,
    });
    client.join(data.tableId);
    this.server.to(data.tableId).emit('tableState', { players });
  }
}
