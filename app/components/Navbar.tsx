import Link from "next/link";

export function Navbar() {
  return (
    <nav className="bg-emerald-500 text-cyan-50 p-4 text-3xl">
      <ul className="flex space-x-10 container mx-auto justify-center">
        <Link href="/" className="text-cyan-50">
          Liste annonces
        </Link>
        <Link href="/listings/new" className="text-cyan-50">
          Nouvelle annonce
        </Link>
      </ul>
    </nav>
  );
}
