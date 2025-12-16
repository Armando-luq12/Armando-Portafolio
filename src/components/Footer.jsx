import React from "react";

export default function Footer() {
  return (
    <footer className="w-full py-6 bg-[#041C32]">
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent"></div>

      <p className="text-center mt-4 text-sm text-gray-300 tracking-wider">
        © {new Date().getFullYear()} Armando — Todos los derechos reservados
      </p>
    </footer>
  );
}