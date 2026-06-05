export default function Loading() {
  return (
    <main className="grid min-h-dvh place-items-center px-4 text-center text-bone">
      <div className="grid gap-4">
        <div className="mx-auto h-2 w-48 overflow-hidden rounded-full bg-bone/10">
          <div className="h-full w-1/2 animate-pulse rounded-full bg-phosphor" />
        </div>
        <p className="text-sm uppercase text-bone/55">Sintonizando la cinta...</p>
      </div>
    </main>
  );
}
