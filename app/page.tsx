import { Button } from "@/components/Button";
import { CategoryCard } from "@/components/CategoryCard";
import { Hero } from "@/components/Hero";
import { ProductGrid } from "@/components/ProductGrid";
import { SectionTitle } from "@/components/SectionTitle";
import { StoryCard } from "@/components/StoryCard";
import { categories, featuredProducts, stories } from "@/lib/data";

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Categorias"
          title="Descubra por perfil, contexto e momento"
          description="Uma seleção pensada para acompanhar sua mesa, seu aperitivo e sua próxima descoberta."
        />

        <div className="mt-8 flex snap-x gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-2 xl:grid-cols-3">
          {categories.map((category) => (
            <div key={category.id} className="min-w-[80%] snap-start md:min-w-0">
              <CategoryCard category={category} />
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionTitle
            eyebrow="Seleção"
            title="Descubra nossos rótulos"
            description="Uma curadoria para quem gosta de conhecer o que há de bom, com qualidade e história."
          />
          <Button href="/bebidas" variant="secondary">Ver todos</Button>
        </div>

        <ProductGrid products={featuredProducts} />
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Histórias"
          title="Histórias que merecem ser conhecidas"
          description="Cada bebida carrega uma origem, um produtor e um momento que vale ser lembrado."
        />

        <div className="mt-8 grid gap-4 lg:grid-cols-2 xl:grid-cols-4">
          {stories.map((story) => (
            <StoryCard key={story.id} story={story} />
          ))}
        </div>
      </section>

      <section id="sobre" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 overflow-hidden rounded-[28px] border border-[#e7dacc] bg-[#fffdfb] lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative min-h-[300px]">
            <img
              src="https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=1200&q=80"
              alt="Pessoas em torno de garrafas e mesa de degustação"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#7b5a45]">Sobre o Quintal</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-[#171413]">
              Mais do que um ponto de venda: um ponto de encontro.
            </h2>
            <p className="mt-5 text-base leading-7 text-[#5f514a]">
              O Quintal da Bebida nasce para levar à feira uma seleção especial de bebidas para quem gosta de descobrir novos sabores e fazer boas escolhas. Reunimos cervejas especiais, vinhos, cachaças e outras bebidas selecionadas em um ambiente simples e descontraído.
            </p>
            <p className="mt-4 text-base leading-7 text-[#5f514a]">
              A proposta é ser uma experiência de descoberta: conhecer as histórias, entender o produtor e encontrar o rótulo ideal para acompanhar um momento, uma conversa ou uma mesa bem montada.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
