// src/app/page.tsx
import UploadForm from "@/components/UploadForm";
import ContactsTable from "@/components/ContactsTable";
import LogoutButton from "@/components/LogoutButton";
import { createClient } from "@/lib/supabaseServer";
import Link from "next/link";

export default async function Page() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return (
      <main className="space-y-8">
        <h2 className="text-2xl font-semibold">Welcome</h2>
        <p>Please <Link className="underline" href="/login">sign in</Link> to manage your contacts.</p>
      </main>
    );
  }

  return (
    <main className="space-y-8">
      <section>
        <h2 className="text-2xl font-semibold">CSV to Supabase Contacts</h2>
        <p className="text-gray-600">Upload a CSV and the rows will go into your organization only.</p>
      </section>
      <LogoutButton />
      <UploadForm />
      <ContactsTable />
    </main>
  );
}