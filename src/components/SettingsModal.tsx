"use client";

import { useState, useEffect } from "react";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function SettingsModal({ open, onClose }: Props) {
  const [key, setKey] = useState("");

  useEffect(() => {
    if (open) {
      setKey(localStorage.getItem("openai_api_key") || "");
    }
  }, [open]);

  const save = () => {
    if (key.trim()) {
      localStorage.setItem("openai_api_key", key.trim());
    } else {
      localStorage.removeItem("openai_api_key");
    }
    onClose();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-slate-800 rounded-xl p-6 w-full max-w-md mx-4 border border-slate-700">
        <h2 className="text-xl font-bold mb-4">Settings</h2>
        <label className="block text-sm text-slate-400 mb-2">
          OpenAI API Key
        </label>
        <input
          type="password"
          value={key}
          onChange={(e) => setKey(e.target.value)}
          placeholder="sk-..."
          className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 mb-2"
        />
        <p className="text-xs text-slate-500 mb-6">
          Your key is stored only in your browser&apos;s local storage. It is
          sent to the server only for API requests and never persisted
          server-side. Alternatively, set the <code>OPENAI_API_KEY</code>{" "}
          environment variable on the server.
        </p>
        <div className="flex gap-3 justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-slate-600 text-slate-300 hover:bg-slate-700 transition"
          >
            Cancel
          </button>
          <button
            onClick={save}
            className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-500 transition"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
