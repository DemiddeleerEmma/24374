type Annonce = {
  id: number;
  title: string;
  content: string;
  price: number;
};

type AnnonceFormProps = {
  action: (form: FormData) => Promise<void>;
  annonce?: Annonce;
};

export default function AnnonceForm({ action, annonce }: AnnonceFormProps) {
  return (
    <form action={action}>
      <input type="hidden" name="id" value={annonce?.id ?? ""} />
      <label className="flex flex-col gap-1 font-bold">
        Titre
        <input name="title" defaultValue={annonce?.title} required />
      </label>
      <label className="flex flex-col gap-1 font-bold">
        Contenu
        <textarea name="content" defaultValue={annonce?.content} required />
      </label>
      <label className="flex flex-col gap-1 font-bold">
        Prix de l&apos;article
        <input
          type="number"
          name="pages"
          min={1}
          defaultValue={annonce?.price}
          required
          className="rounded border p-2"
        />
      </label>
      <button>Enregistrer</button>
    </form>
  );
}
