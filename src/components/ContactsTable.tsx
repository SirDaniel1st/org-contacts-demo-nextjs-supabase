// src/components/ContactsTable.tsx
import { createClient } from "@/lib/supabaseServer";

export default async function ContactsTable() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return <p>Please sign in to view contacts.</p>;

  const { data, error } = await supabase
    .from("contacts")
    .select("id, full_name, email, phone, company, created_at")
    .order("created_at", { ascending: false })
    .limit(200);

  if (error) {
    return <p>Failed to load contacts: {error.message}</p>;
  }

  if (!data || data.length === 0) {
    return <p>No contacts yet. Upload a CSV to get started.</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border border-gray-200">
        <thead>
          <tr className="bg-gray-50">
            <th className="px-3 py-2 text-left">Name</th>
            <th className="px-3 py-2 text-left">Email</th>
            <th className="px-3 py-2 text-left">Phone</th>
            <th className="px-3 py-2 text-left">Company</th>
            <th className="px-3 py-2 text-left">Added</th>
          </tr>
        </thead>
        <tbody>
          {data.map(row => (
            <tr key={row.id} className="border-t">
              <td className="px-3 py-2">{row.full_name}</td>
              <td className="px-3 py-2">
                {row.email ? (
                  <a href={`mailto:${row.email}`} className="underline">{row.email}</a>
                ) : null}
              </td>
              <td className="px-3 py-2">{row.phone}</td>
              <td className="px-3 py-2">{row.company}</td>
              <td className="px-3 py-2">{new Date(row.created_at).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}