import { StoryCard } from "@/components/StoryCard";
import { SectionTitle } from "@/components/SectionTitle";
import { stories } from "@/lib/data";

export default function StoriesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <SectionTitle
        eyebrow="Histórias"
        title="Histórias que merecem ser conhecidas"
        description="A bebida é só o começo. As histórias por trás do produtor, do terroir e do rótulo fazem a diferença."
      />

      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {stories.map((story) => (
          <StoryCard key={story.id} story={story} />
        ))}
      </div>
    </div>
  );
}
