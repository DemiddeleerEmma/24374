import { createAnnonce } from "@/lib/annonces";
import AnnonceForm from "@/app/components/AnnonceForm";
import { PageTitle } from "@/app/components/PageTitle";

export default function NewAnnoncePage() {
  return (
    <>
      <PageTitle>Nouvelle annonce</PageTitle>
      <AnnonceForm action={createAnnonce} />
    </>
  );
}
