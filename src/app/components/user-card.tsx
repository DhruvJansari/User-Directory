import Link from "next/link";
import { User } from "@/types/user";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { tabColorFor, initialsFor } from "@/app/lib/tab-color";

export function UserCard({ user }: { user: User }) {
  const tab = tabColorFor(user.id);
  const initials = initialsFor(user.firstName, user.lastName);

  return (
    <Link
      href={`/users/${user.id}`}
      className="group relative block overflow-hidden rounded-md border border-border bg-card shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      {/* Rolodex tab */}
      <div
        className="flex h-8 items-center justify-between px-3"
        style={{ backgroundColor: tab.bg }}
      >
        <span className="font-mono text-[11px] font-medium tracking-wide text-white/85">
          #{String(user.id).padStart(4, "0")}
        </span>
        <span className="font-mono text-[11px] tracking-wide text-white/85">
          {tab.name}
        </span>
      </div>

      <div className="paper-texture p-4">
        <div className="flex items-start gap-3">
          <Avatar className="h-12 w-12 shrink-0 border border-border">
            <AvatarImage src={user.image} alt={`${user.firstName} ${user.lastName}`} />
            <AvatarFallback
              style={{ backgroundColor: tab.tint, color: tab.bg }}
            >
              {initials}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0 flex-1">
            <h3 className="truncate font-display text-base font-semibold leading-tight">
              {user.firstName} {user.lastName}
            </h3>
            <p className="truncate text-sm text-muted-foreground">
              {user.company?.title ?? "—"}
            </p>
          </div>
        </div>

        <dl className="mt-4 space-y-1.5 border-t border-dashed border-border pt-3">
          <div className="flex items-center justify-between gap-2">
            <dt className="text-[11px] uppercase tracking-wide text-muted-foreground">
              Email
            </dt>
            <dd className="truncate font-mono text-xs">{user.email}</dd>
          </div>
          <div className="flex items-center justify-between gap-2">
            <dt className="text-[11px] uppercase tracking-wide text-muted-foreground">
              Dept.
            </dt>
            <dd className="truncate font-mono text-xs">
              {user.company?.department ?? "—"}
            </dd>
          </div>
        </dl>
      </div>
    </Link>
  );
}
