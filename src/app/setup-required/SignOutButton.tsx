"use client";
import { supabaseBrowser } from "@/lib/supabase/client";
export function SignOutButton() { return <button className="btn btn-ghost" onClick={async () => { await supabaseBrowser().auth.signOut(); window.location.href = "/login"; }}>Sign out</button>; }
