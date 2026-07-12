
export function Footer() {
  return (
    <footer className="w-full border-t border-border bg-background mt-auto py-8">
      <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-sm text-muted-foreground font-medium">
          © 2024 Core HRM Systems
        </div>
        <div className="flex gap-6 text-sm text-muted-foreground">
          <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-primary transition-colors">Data Sovereignty</a>
        </div>
      </div>
    </footer>
  );
}
