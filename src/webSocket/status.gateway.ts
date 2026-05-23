/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unsafe-call */

import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';

import { Server, Socket } from 'socket.io';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class StatusGateway
  implements OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer()
  server: Server;

  // stock des utilisateurs connectés
  private users = new Map<number, string>();

  /* =========================================================
     CONNECT
  ========================================================= */
  handleConnection(client: Socket) {
    console.log('🔌 utilisateur connecté :', client.id);
  }

  /* =========================================================
     DISCONNECT
  ========================================================= */
  handleDisconnect(client: Socket) {
    for (const [userId, socketId] of this.users) {
      if (socketId === client.id) {
        this.users.delete(userId);

        this.server.emit('user-status', {
          userId,
          status: 'OFFLINE',
        });
      }
    }

    console.log('❌ utilisateur déconnecté :', client.id);
  }

  /* =========================================================
     IDENTIFY USER
  ========================================================= */
  @SubscribeMessage('identify')
  handleIdentify(
    client: Socket,
    payload: { userId: number },
  ) {
    this.users.set(payload.userId, client.id);

    this.server.emit('user-status', {
      userId: payload.userId,
      status: 'ONLINE',
    });
  }

  /* =========================================================
     UPDATE STATUS MANUEL
  ========================================================= */
  @SubscribeMessage('change-status')
  handleStatusChange(
    client: Socket,
    payload: {
      userId: number;
      status: string;
    },
  ) {
    this.server.emit('user-status', payload);
  }
}