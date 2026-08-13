export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-10 border-t border-border">
      <div className="mx-auto max-w-6xl px-4 py-8 text-center">
        <p className="text-xs text-muted-foreground/70">
          © {year} · Tous droits réservés
        </p>
      </div>
    </footer>
  );
}
