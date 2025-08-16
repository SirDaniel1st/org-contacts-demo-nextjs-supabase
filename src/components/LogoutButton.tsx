// src/components/LogoutButton.tsx
"use client";

import { signOut } from "@/app/login/actions";

export default function LogoutButton() {
  return (
    <form action={signOut}>
      <button
        type="submit"
        className="rounded bg-gray-200 px-3 py-2 hover:bg-gray-300"
      >
        Log out
      </button>
    </form>
  );
}
