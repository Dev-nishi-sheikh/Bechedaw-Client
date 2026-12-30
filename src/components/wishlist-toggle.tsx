"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Heart } from "lucide-react";

const api = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api";
type Saved = { listing?: string | { _id?: string } };

export default function WishlistToggle({ listingId }: { listingId: string }) {
  const [saved, setSaved] = useState(false);
  const [needsLogin, setNeedsLogin] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    fetch(`${api}/wishlist`, { credentials: "include" })
      .then((response) => response.ok ? response.json() : null)
      .then((rows: Saved[] | null) => {
        if (!active || !rows) return;
        setSaved(rows.some((row) => (typeof row.listing === "string" ? row.listing : row.listing?._id) === listingId));
      })
      .catch(() => undefined);
    return () => { active = false; };
  }, [listingId]);
  async function toggle() {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const response = await fetch(`${api}/wishlist/${listingId}`, { method: saved ? "DELETE" : "POST", credentials: "include" });
      if (response.status === 401) { setNeedsLogin(true); return; }
      if (!response.ok) throw new Error("Could not update your saved finds.");
      setSaved(!saved);
      setNeedsLogin(false);
    } catch { setError("Could not update your saved finds. Try again."); } finally { setBusy(false); }
  }
  return <div className="wishlist-control"><button className={`wishlist-button${saved ? " is-saved" : ""}`} type="button" disabled={busy} aria-pressed={saved} onClick={() => void toggle()}><Heart size={16} fill={saved ? "currentColor" : "none"}/>{saved ? "Saved" : "Save for later"}</button>{needsLogin && <Link href="/login">Log in to save this find</Link>}{error && <small role="alert">{error}</small>}</div>;
}
