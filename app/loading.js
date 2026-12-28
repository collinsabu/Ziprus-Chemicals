export default function Loading() {
  return (
    <main className="flex min-h-[55vh] items-center justify-center px-6 pt-28" aria-busy="true">
      <div role="status" className="flex items-center gap-3 rounded-xl bg-emerald-50 px-5 py-4 text-sm font-semibold text-[#035145]">
        <span aria-hidden="true" className="h-5 w-5 rounded-full border-2 border-emerald-200 border-t-emerald-700 motion-safe:animate-spin" />
        Opening page…
      </div>
    </main>
  );
}
