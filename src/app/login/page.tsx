// src/app/login/page.tsx
import { login, signup } from "./actions";

export default function LoginPage() {
  return (
    <form className="flex flex-col gap-3 max-w-sm mx-auto p-6">
      <label htmlFor="email">Email:</label>
      <input id="email" name="email" type="email" required className="border px-3 py-2" />

      <label htmlFor="password">Password:</label>
      <input id="password" name="password" type="password" required className="border px-3 py-2" />

      <button formAction={login} className="border px-3 py-2">Log in</button>
      <button formAction={signup} className="border px-3 py-2">Sign up</button>
    </form>
  );
}