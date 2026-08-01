type ErrorStateProps = {
  title: string;
  description: string;
};

export default function ErrorState({
  title,
  description,
}: ErrorStateProps) {
  return (
    <div className="rounded-2xl border border-red-900 bg-red-950/40 p-6 text-red-200">
      <h2 className="text-xl font-bold">{title}</h2>
      <p className="mt-2 text-sm text-red-300">{description}</p>
    </div>
  );
}