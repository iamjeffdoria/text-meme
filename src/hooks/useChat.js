import { useRef, useState } from "react";

const INITIAL_MESSAGES = [
  { id: 1, from: "them", text: "Hoy, nakita mo na ba yung chat ko?" },
  { id: 2, from: "me", text: "Oo" },
  { id: 3, from: "them", text: "Bakit di ka nag-reply?" },
  { id: 4, from: "me", text: "Wala lang. Trip ko lang." },
];

export default function useChat() {
  const nextId = useRef(INITIAL_MESSAGES.length + 1);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [profile, setProfile] = useState({ name: "Name", status: "Active now", avatar: null });
  const [limitHit, setLimitHit] = useState(false);

  const addMessage = (from) => {
    const id = nextId.current++;
    setMessages((prev) => [...prev, { id, from, text: "" }]);
  };

  const updateMessage = (id, patch) => {
    setLimitHit(false);
    setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, ...patch } : m)));
  };

  const removeMessage = (id) => {
    setLimitHit(false);
    setMessages((prev) => prev.filter((m) => m.id !== id));
  };

  const rejectChange = (lastGood) => {
    setMessages(lastGood);
    setLimitHit(true);
  };

  const clearLimit = () => setLimitHit(false);

  return {
    messages,
    profile,
    setProfile,
    limitHit,
    rejectChange,
    clearLimit,
    addMessage,
    updateMessage,
    removeMessage,
  };
}