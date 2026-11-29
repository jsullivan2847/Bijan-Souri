export async function Footer() {
  "use cache";
  return (
    <footer className="px-5 py-8 text-xs text-neutral-500 md:px-10">
      © {new Date().getFullYear()} Bijan Souri
    </footer>
  );
}
