"use client";
import { useState } from "react";

export default function TriggerPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleReveal() {
    if (status === "done") return;
    setStatus("sending");
    setMessage("Sending signal…");

    try {
      const res = await fetch("/api/reveal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          secret: process.env.NEXT_PUBLIC_REVEAL_SECRET,
        }),
      });
      const data = await res.json();

      if (data.ok) {
        setStatus("done");
        setMessage("Signal sent! Watch the screen.");
      } else {
        setStatus("error");
        setMessage(data.error || "Something went wrong.");
      }
    } catch {
      setStatus("error");
      setMessage("Network error. Try again.");
    }
  }

  return (
    <main style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      background: "#080810",
      color: "#fff",
      fontFamily: "'Inter', sans-serif",
      gap: "2rem",
      padding: "2rem",
    }}>
      <h1 style={{ fontSize: "1.4rem", fontWeight: 500, opacity: 0.6, margin: 0 }}>
        Grootan — Launch Control
      </h1>

      <button
        onClick={handleReveal}
        disabled={status === "done" || status === "sending"}
        style={{
          padding: "20px 56px",
          fontSize: "1.3rem",
          fontWeight: 600,
          borderRadius: "14px",
          border: "none",
          background: status === "done" ? "#2a2a3a" : "#ffffff",
          color: status === "done" ? "#666" : "#080810",
          cursor: status === "done" ? "default" : "pointer",
          transition: "transform 0.1s, background 0.3s",
          transform: status === "sending" ? "scale(0.97)" : "scale(1)",
        }}
      >
        {status === "idle"    && "Reveal Grootan"}
        {status === "sending" && "Sending…"}
        {status === "done"    && "Launched"}
        {status === "error"   && "Retry"}
      </button>

      {message && (
        <p style={{
          fontSize: "1rem",
          opacity: 0.65,
          margin: 0,
          color: status === "error" ? "#ff6b6b" : "#fff",
        }}>
          {message}
        </p>
      )}
    </main>
  );
}