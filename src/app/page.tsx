import { site } from "@/lib/site";

export default function Home() {
  return (
    <main className="mx-auto max-w-[1240px] px-6 py-24">
      <p className="font-display text-xl font-semibold text-blue">Hei, jeg er Khalid.</p>
      <h1 className="mt-3 text-5xl font-extrabold">
        {site.role} i {site.city}
      </h1>
    </main>
  );
}
