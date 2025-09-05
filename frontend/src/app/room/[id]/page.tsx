"use client";
import { useEffect, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { connectRoomSocket } from "@/lib/ws";

type Message = { id?: number; user_id?: string; userId?: string; content: string; created_at?: string };

export default function RoomDetail() {
    const params = useParams<{ id: string }>();
    const router = useRouter();
    const roomId = Number(params?.id);
    const [messages, setMessages] = useState<Message[]>([]);
    const [text, setText] = useState("");
    const socketRef = useRef<WebSocket | null>(null);
    const userIdRef = useRef<string>("");

    useEffect(() => {
        api.me().then((m) => {
            if (!m?.userId) {
                router.replace("/");
                return;
            }
            userIdRef.current = m.userId;
        });
    }, [router]);

    useEffect(() => {
        if (!roomId) return;
        api.getMessages(roomId).then((data) => setMessages(data));
    }, [roomId]);

    useEffect(() => {
        if (!roomId) return;
        if (!userIdRef.current) return; // wait until userId is set
        const ws = connectRoomSocket(roomId, userIdRef.current);
        socketRef.current = ws;

        ws.onmessage = (evt) => {
            const payload = JSON.parse(evt.data) as { userId?: string; content: string; is_system?: boolean };
            setMessages((prev) => [...prev, { userId: payload.userId, content: payload.content }]);
        };
        ws.onclose = () => {};
        return () => { ws.close(); };
    }, [roomId, userIdRef.current]);

    const send = () => {
        const ws = socketRef.current;
        const uid = userIdRef.current;
        if (!ws || ws.readyState !== 1 || !text.trim()) return;
        ws.send(JSON.stringify({ userId: uid, content: text.trim() }));
        setText("");
    };

    return (
        <div className="container">
            <div className="card chatCard">
                <div className="chatHeader">
                    <div className="chatTitle">Room #{roomId}</div>
                    <div className="muted">User: {userIdRef.current}</div>
                </div>
                <div className="messages" id="chatWindow">
                    {messages.map((m, idx) => {
                        const isSystem = (m as any).is_system;
                        const isMe = (m.userId || m.user_id) === userIdRef.current;
                        const initials = (m.userId || m.user_id || "?").slice(0, 2).toUpperCase();
                        return (
                            <div className={`msgRow ${isMe ? 'me' : 'other'}`} key={idx}>
                                <div className="bubbleRow" style={{ flexDirection: isMe ? 'row-reverse' : 'row' }}>
                                    {!isSystem && <div className="avatar">{initials}</div>}
                                    <div className={`bubble ${isSystem ? 'system' : (isMe ? 'me' : 'other')}`}>
                                        <div>{m.content}</div>
                                        <span className="meta">{isSystem ? 'System' : (isMe ? 'You' : (m.userId || m.user_id))}</span>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
                <div className="inputBar">
                    <input className="input" value={text} onChange={(e) => setText(e.target.value)} placeholder="Type a message..." />
                    <button className="button" onClick={send}>Send</button>
                </div>
            </div>
        </div>
    );
}


