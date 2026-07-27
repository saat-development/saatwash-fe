type StaticPageProps = {
  title: string;
  description: string;
};

export default function StaticPage({ title, description }: StaticPageProps) {
  return (
    <section className="mx-auto flex min-h-full max-w-4xl flex-col justify-center px-6 py-16">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-blue-700">
        SAAT Wash
      </p>

      <h1 className="mb-4 text-3xl font-bold text-slate-900 md:text-4xl">
        {title}
      </h1>

      <p className="max-w-2xl text-base leading-7 text-slate-600 md:text-lg">
        {description}
      </p>
    </section>
  );
}
