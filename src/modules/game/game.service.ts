import { Injectable } from '@nestjs/common';

type Player = {
  userId: string;
  socketId: string;
};

@Injectable()
export class GameService {
  private tables: Map<string, Player[]> = new Map();

  joinTable(tableId: string, player: Player) {
    const players = this.tables.get(tableId) || [];

    players.push(player);
    this.tables.set(tableId, players);

    return players;
  }

  leaveTable(tableId: string, socketId: string) {
    const players = this.tables.get(tableId) || [];
    const updatedPlayers = players.filter((p) => p.socketId !== socketId);
    this.tables.set(tableId, updatedPlayers);
    return updatedPlayers;
  }

  getPlayers(tableId: string) {
    return this.tables.get(tableId) || [];
  }
}
