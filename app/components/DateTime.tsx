export function DateTime({ value }: { value: string }) {
  const date = new Date(value.replace(" ", "T") + "Z");
  return (
    <time dateTime={date.toISOString()}>
      {date.toLocaleString("fr-BE", { timeZone: "Europe/Brussels" })}
    </time>
  );
}
