"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { useRouter } from "next/navigation";

type Room = { id: number; name: string };

export default function RoomsPage() {
    const router = useRouter();
    const [rooms, setRooms] = useState<Room[]>([]);
    const [name, setName] = useState("");

    useEffect(() => {
        api.me().then((m) => {
            if (!m?.userId) {
                router.replace("/");
                return;
            }
            api.getRooms().then(setRooms);
        });
    }, [router]);

    const create = async () => {
        if (!name.trim()) return;
        const me = await api.me();
        const room = await api.createRoom(name.trim(), me?.userId || "");
        setRooms((r) => [...r, room]);
        setName("");
    };

    return (
        <div className="container">
            <div className="card">
                <h2 className="title">Rooms</h2>
                <div className="row" style={{ marginBottom: 12 }}>
                    <input className="input" placeholder="New room name" value={name} onChange={(e) => setName(e.target.value)} />
                    <button className="button" onClick={create}>Create</button>
                </div>
                <ul className="roomsList">
                    {rooms.map((r) => (
                        <li key={r.id}>
                            <a href={`/room/${r.id}`}>{r.name}</a>
                            <span className="chip">Open</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}


