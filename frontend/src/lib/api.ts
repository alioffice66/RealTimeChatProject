import axios from "axios";

// Use ASGI server (Daphne) on 8001 by default so HTTP + WS share same origin
const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:8001/api";

export const api = {
    login: (userId: string) => axios.post(`${API_BASE}/auth/login/`, { userId }, { withCredentials: true }).then(r => r.data),
    me: () => axios.get(`${API_BASE}/auth/me/`, { withCredentials: true }).then(r => r.data),
    getRooms: () => axios.get(`${API_BASE}/rooms/`).then(r => r.data),
    createRoom: (name: string, creatorUserId: string) => axios.post(`${API_BASE}/rooms/`, { name, creator_user_id: creatorUserId }, { withCredentials: true }).then(r => r.data),
    getMessages: (roomId: number) => axios.get(`${API_BASE}/rooms/${roomId}/messages/`, { withCredentials: true }).then(r => r.data),
};


