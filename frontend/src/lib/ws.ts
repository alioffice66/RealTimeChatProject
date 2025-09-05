export function connectRoomSocket(roomId: number, userId: string) {
    const WS_BASE = process.env.NEXT_PUBLIC_WS_BASE || "ws://localhost:8001";
    // include userId in query string so server can announce joins
    return new WebSocket(`${WS_BASE}/ws/rooms/${roomId}/?userId=${encodeURIComponent(userId)}`);
}


