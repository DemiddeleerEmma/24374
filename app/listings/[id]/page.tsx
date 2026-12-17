import Link from "next/link";
import { notFound } from "next/navigation";
import { getAnnonce, deleteAnnonce } from "@/lib/annonces";
import { DateTime } from "@/app/components/DateTime";
type AnnoncePageProps = {
  params: Promise<{ id: string }>;
};

export default async function AnnoncePage(props: AnnoncePageProps) {
  const id = Number((await props.params).id);
  const annonce = await getAnnonce(id);
  if (!annonce) notFound();

  return (
    <article>
      <h1 className="my-6 text-5xl font-bold">{annonce.title}</h1>
      <p className="whitespace-pre-line text-lg leading-8">{annonce.content}</p>
      <p className="whitespace-pre-line text-lg leading-8">{annonce.price}</p>
      <p className="mt-8 flex gap-4">
        Publié le <DateTime value={annonce.date} />
      </p>

      <div className="mt-8 flex gap-4">
        <Link href="/" className="hover:underline">
          ← Retour à la liste des annonces
        </Link>
        <Link
          href={`/listings/${annonce.id}/edit`}
          className="text-emerald-600 hover:underline"
        >
          Modifier
        </Link>
        <form
          action={deleteAnnonce.bind(null, annonce.id)}
          className="mt-3 flex flex-col"
        >
          <button className="rounded bg-red-600 p-2 text-white hover:bg-red-700">
            Supprimer
          </button>
        </form>
      </div>
    </article>
  );
}
