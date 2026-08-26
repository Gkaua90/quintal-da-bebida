import Link from "next/link";
import { notFound } from "next/navigation";
import { stories } from "@/lib/data";

export function generateStaticParams() {
  return stories.map((story) => ({ slug: story.slug }));
}

export default function StoryPage({ params }: { params: { slug: string } }) {
  const story = stories.find((item) => item.slug === params.slug);

  if (!story) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Link href="/historias" className="mb-6 inline-block text-sm text-[#7b5a45]">
        ← Voltar para histórias
      </Link>

      <article className="overflow-hidden rounded-[30px] border border-[#e7dacc] bg-[#fffdfb]">
        <img src={story.image} alt={story.title} className="h-[320px] w-full object-cover sm:h-[420px]" />
        <div className="p-6 sm:p-8">
          <p className="text-[10px] uppercase tracking-[0.22em] text-[#7b5a45]">{story.category}</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-[#171413] sm:text-5xl">
            {story.title}
          </h1>
          <p className="mt-5 text-base leading-7 text-[#5f514a]">{story.content}</p>
        </div>
      </article>
    </div>
  );
}
