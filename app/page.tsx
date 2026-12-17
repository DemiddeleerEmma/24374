import { getAnnonces } from "@/lib/annonces";
import Link from "next/link";
import { PageTitle } from "./components/PageTitle";
import { DateTime } from "@/app/components/DateTime";
export const dynamic = "force-dynamic";
export default async function AnnoncesPage() {
  const annonces = await getAnnonces();

  return (
    <>
      <div className="my-4 flex items-center justify-between">
        <PageTitle>Annonce</PageTitle>
        <Link
          href="/listings/new"
          className="rounded bg-emerald-600 px-4 py-2 text-white hover:bg-emerald-700"
        >
          Nouvelle annonce
        </Link>
      </div>
      <ul className="flex flex-col gap-4">
        {annonces.map((annonce) => (
          <li key={annonce.id} className="rounded border border-gray-400 p-4">
            <h2 className="text-xl font-bold">
              <Link
                href={`/listings/${annonce.id}`}
                className="hover:underline"
              >
                {annonce.title}
              </Link>
            </h2>
            <p className="text-sm text-gray-500">
              Publié le <DateTime value={annonce.date} />
            </p>
            <p className="my-2">{annonce.content}</p>
            <p className="my-2">{annonce.price}</p>

            <Link
              href={`/listings/${annonce.id}/edit`}
              className="text-emerald-600 hover:underline"
            >
              Modifier
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
