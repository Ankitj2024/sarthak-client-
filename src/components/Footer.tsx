import React from 'react';
import { PERSONAL_INFO } from '../data';

export default function Footer() {
  return (
    <footer className="py-12 px-6 text-center border-t border-white/5">
      <p className="text-zinc-500 font-medium text-sm">
        © {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.
      </p>
    </footer>
  );
}
