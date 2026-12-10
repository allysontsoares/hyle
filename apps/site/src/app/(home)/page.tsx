import Link from "next/link";

export default function HomePage() {
  return (
    <main
      id="main"
      className="mx-auto flex max-w-3xl flex-1 flex-col justify-center gap-6 px-6 py-24"
    >
      <h1 className="text-5xl font-semibold tracking-tight">hylē</h1>
      <p className="text-lg text-fd-muted-foreground">
        Copy-paste React components on Park UI tokens. Panda CSS or Tailwind CSS — same API, same
        pixels.
      </p>
      <Link href="/docs" className="font-medium underline underline-offset-4">
        Read the docs
      </Link>
    </main>
  );
}
