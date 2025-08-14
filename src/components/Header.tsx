"use client";

import { ConnectButton } from "@rainbow-me/rainbowkit";
import { FaGithub } from "react-icons/fa";

export default function Header() {
  return (
    <header className="flex items-center justify-between px-6 py-3 bg-white text-gray-800">
      {/* Kiri: Logo GitHub + Judul */}
      <div className="flex items-center gap-4">
        <a
          href="https://github.com/username/tsender"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-gray-800 hover:text-gray-600 transition-colors duration-200"
        >
          {/* Icon ikut warna teks */}
          <FaGithub size={24} className="text-current" />
          <span>GitHub</span>
        </a>
        <h1 className="text-xl font-bold">TSender</h1>
      </div>

      {/* Kanan: ConnectButton */}
      <ConnectButton />
    </header>
  );
}
