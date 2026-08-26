import Link from "next/link";
import type { Story } from "@/lib/data";

export function StoryCard({ story }: { story: Story }) {
  return (
    <article className="overflow-hidden rounded-[22px] border border-[#e9ddd1] bg-white transition hover:-translate-y-1 hover:border-[#d7bea7]">
      <div className="relative h-52 overflow-hidden bg-[#efe5dc]">
        <img src={story.image} alt={story.title} className="h-full w-full object-cover" />
      </div>
      <div className="space-y-3 p-4">
        <p className="text-[10px] uppercase tracking-[0.22em] text-[#7b5a45]">{story.category}</p>
        <Link href={`/historias/${story.slug}`} className="block text-xl font-medium text-[#171413]">
          {story.title}
        </Link>
        <p className="text-sm leading-6 text-[#5f514a]">{story.excerpt}</p>
      </div>
    </article>
  );
}
