"use client";

import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { User } from "@/types/user";
import { getUsers, ApiError } from "@/app/lib/api";
import { Input } from "@/components/ui/input";
import { UserCard } from "@/components/user-card";
import { UserCardSkeleton } from "@/components/user-card-skeleton";
import { ErrorPanel } from "@/components/error-panel";

export default function HomePage() {
  const [users, setUsers] = useState<User[]>([]);
  const [status, setStatus] = useState<"loading" | "error" | "ready">(
    "loading"
  );
  const [errorMessage, setErrorMessage] = useState("");
  const [query, setQuery] = useState("");

  async function load() {
    setStatus("loading");
    try {
      const data = await getUsers(30);
      setUsers(data);
      setStatus("ready");
    } catch (err) {
      setErrorMessage(
        err instanceof ApiError
          ? err.message
          : "Something went wrong while reaching the server."
      );
      setStatus("error");
    }
  }

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return users;
    return users.filter((u) =>
      [
        u.firstName,
        u.lastName,
        u.email,
        u.company?.title,
        u.company?.department,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [users, query]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-8 max-w-xl">
        <p className="font-mono text-xs uppercase tracking-widest text-primary">
          {status === "ready" ? `${users.length} entries on file` : "Roster"}
        </p>
        <h1 className="mt-1 font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Directory
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Browse the roster below, or search by name, email, title, or
          department. Click any entry to open its full card.
        </p>
      </div>

      <div className="relative mb-6 max-w-sm">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search the roster…"
          className="pl-9"
          disabled={status !== "ready"}
          aria-label="Search users"
        />
      </div>

      {status === "loading" && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <UserCardSkeleton key={i} />
          ))}
        </div>
      )}

      {status === "error" && (
        <div className="py-12">
          <ErrorPanel message={errorMessage} onRetry={load} />
        </div>
      )}

      {status === "ready" && filtered.length === 0 && (
        <div className="rounded-md border border-dashed border-border py-16 text-center">
          <p className="font-display text-lg font-semibold">No matches</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Nobody in the roster matches &ldquo;{query}&rdquo;. Try a
            different search.
          </p>
        </div>
      )}

      {status === "ready" && filtered.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      )}
    </div>
  );
}
