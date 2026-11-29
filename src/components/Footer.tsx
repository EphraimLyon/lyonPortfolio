export function Footer() {
  return (
    <footer className="border-t border-zinc-200/50 px-6 py-10 dark:border-zinc-800/50">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          © {new Date().getFullYear()} Alex Morgan. Built with Next.js & Tailwind.
        </p>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Crafted with care · Available for freelance & full-time roles
        </p>
      </div>
    </footer>
  );
}
