// src/components/UploadForm.tsx
"use client";

import Papa from "papaparse";
import { useState } from "react";

type CsvRow = Record<string, string>;

export default function UploadForm() {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const onFile = async (file: File) => {
    setBusy(true);
    setMessage(null);

    Papa.parse<CsvRow>(file, {
      header: true,
      skipEmptyLines: true,
      complete: async (results) => {
        try {
          const rows = results.data.map(r => ({
            full_name: r.full_name || r.name || r.FullName || r.Name || "",
            email: r.email || r.Email || "",
            phone: r.phone || r.Phone || "",
            company: r.company || r.Company || "",
          }));

          const res = await fetch("/api/contacts", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(rows),
          });

          const json = await res.json();
          if (!res.ok) throw new Error(json.error || "Upload failed");
          setMessage(`Inserted ${json.inserted} contacts`);
        } catch (err: any) {
          setMessage(err.message || "Something went wrong");
        } finally {
          setBusy(false);
        }
      },
      error: (err) => {
        setBusy(false);
        setMessage(err.message || "Parse error");
      },
    });
  };

  return (
    <div className="space-y-3">
      <input
        type="file"
        accept=".csv"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) onFile(f);
        }}
        disabled={busy}
      />
      {busy && <p>Uploading and inserting...</p>}
      {message && <p>{message}</p>}
      <p className="text-sm text-gray-500">
        Expected headers: full_name, email, phone, company. Flexible casing is supported.
      </p>
    </div>
  );
}