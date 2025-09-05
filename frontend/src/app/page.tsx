"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

export default function Home() {
    const [userId, setUserId] = useState("");
    const router = useRouter();

    useEffect(() => {
        api.me().then((m) => {
            if (m?.userId) {
                setUserId(m.userId);
            }
        }).catch(() => {});
    }, []);

    const submit = () => {
        if (!userId.trim()) return;
        api.login(userId.trim()).then(() => router.push("/rooms"));
    };

    return (
        <div className="container">
            <div className="card">
                <h2 className="title">Welcome</h2>
                <p className="muted" style={{ marginBottom: 16 }}>Enter a User ID to start chatting.</p>
                <div className="row">
                    <input className="input" value={userId} onChange={(e) => setUserId(e.target.value)} placeholder="e.g. user123" />
                    <button className="button" onClick={submit}>Continue</button>
                </div>
            </div>
        </div>
    );
}
