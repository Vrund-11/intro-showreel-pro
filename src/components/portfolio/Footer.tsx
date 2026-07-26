import { profile } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-border border-t">
      <div className="text-muted-foreground mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 text-sm sm:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name} — {profile.role}
        </p>
        <p>{profile.location}</p>
      </div>
    </footer>
  );
}
