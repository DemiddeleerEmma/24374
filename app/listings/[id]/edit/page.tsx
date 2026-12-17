import { notFound } from "next/navigation";
import { editAnnonce, getAnnonce } from "@/lib/annonces";
import AnnonceForm from "@/app/components/AnnonceForm";
import { PageTitle } from "@/app/components/PageTitle";

type EditAnnoncePageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditAnnoncePage(props: EditAnnoncePageProps) {
  const id = Number((await props.params).id);
  const annonce = await getAnnonce(id);
  if (!annonce) notFound();

  return (
    <>
      <PageTitle>Modifier l&apos;annonce</PageTitle>
      <AnnonceForm action={editAnnonce} annonce={annonce} />
    </>
  );
}
