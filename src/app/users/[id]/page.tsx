import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Mail, Phone, AtSign, MapPin, Building2, Cake } from "lucide-react";
import { getUserById, ApiError } from "@/app/lib/api";
import { tabColorFor, initialsFor } from "@/app/lib/tab-color";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export default async function UserDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let user;
  try {
    user = await getUserById(id);
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) {
      notFound();
    }
    throw err;
  }

  const tab = tabColorFor(user.id);
  const initials = initialsFor(user.firstName, user.lastName);

  const fields = [
    { icon: Mail, label: "Email", value: user.email },
    { icon: Phone, label: "Phone", value: user.phone },
    { icon: AtSign, label: "Username", value: `@${user.username}` },
    ...(user.birthDate
      ? [{ icon: Cake, label: "Born", value: user.birthDate }]
      : []),
  ];

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to directory
      </Link>

      <div className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
        {/* Tab header */}
        <div
          className="flex items-center justify-between px-6 py-3"
          style={{ backgroundColor: tab.bg }}
        >
          <span className="font-mono text-xs font-medium tracking-wide text-white/85">
            ENTRY #{String(user.id).padStart(4, "0")}
          </span>
          <span className="font-mono text-xs uppercase tracking-widest text-white/85">
            {tab.name} tab
          </span>
        </div>

        <div className="paper-texture p-6 sm:p-8">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <Avatar className="h-20 w-20 border border-border">
              <AvatarImage
                src={user.image}
                alt={`${user.firstName} ${user.lastName}`}
              />
              <AvatarFallback
                className="text-xl"
                style={{ backgroundColor: tab.tint, color: tab.bg }}
              >
                {initials}
              </AvatarFallback>
            </Avatar>

            <div className="min-w-0">
              <h1 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                {user.firstName} {user.lastName}
              </h1>
              <p className="mt-1 text-muted-foreground">
                {user.company?.title ?? "—"}
                {user.company?.name ? ` · ${user.company.name}` : ""}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {user.company?.department && (
                  <Badge variant="outline">{user.company.department}</Badge>
                )}
                <Badge variant="outline">{user.gender}</Badge>
                <Badge variant="outline">{user.age} yrs</Badge>
              </div>
            </div>
          </div>

          <Separator className="my-6" />

          <section>
            <h2 className="mb-3 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
              Contact
            </h2>
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {fields.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-2.5">
                  <Icon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div className="min-w-0">
                    <dt className="text-[11px] uppercase tracking-wide text-muted-foreground">
                      {label}
                    </dt>
                    <dd className="truncate font-mono text-sm">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </section>

          <Separator className="my-6" />

          <section>
            <h2 className="mb-3 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
              Location &amp; work
            </h2>
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div className="min-w-0">
                  <dt className="text-[11px] uppercase tracking-wide text-muted-foreground">
                    Address
                  </dt>
                  <dd className="font-mono text-sm">
                    {user.address?.address}, {user.address?.city},{" "}
                    {user.address?.state} {user.address?.postalCode},{" "}
                    {user.address?.country}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div className="min-w-0">
                  <dt className="text-[11px] uppercase tracking-wide text-muted-foreground">
                    Company
                  </dt>
                  <dd className="font-mono text-sm">
                    {user.company?.name ?? "—"}
                  </dd>
                </div>
              </div>
            </dl>
          </section>
        </div>
      </div>
    </div>
  );
}
