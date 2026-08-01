export default function UserCardSkeleton() {
  return (
    <div className="w-[320px] rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-2xl">
      <div className="h-7 w-40 animate-pulse rounded bg-zinc-700" />
      <div className="mt-3 h-5 w-32 animate-pulse rounded bg-zinc-700" />
      <div className="mt-6 h-4 w-48 animate-pulse rounded bg-zinc-700" />
    </div>
  );
}