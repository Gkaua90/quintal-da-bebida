import { Button } from "@/components/Button";

export function Hero() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-10 pt-6 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-[28px] border border-[#e7dacc] bg-[#efe5dc] shadow-[0_20px_50px_rgba(25,20,17,0.05)]">
        <div className="grid gap-0 md:grid-cols-[1.05fr_1.25fr]">
          <div className="flex flex-col justify-center px-5 py-7 sm:px-8 lg:px-10">
            <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.28em] text-[#7b5a45]">
              QUINTAL DA BEBIDA
            </p>
            <h1 className="max-w-md text-4xl font-semibold leading-[0.97] tracking-[-0.06em] text-[#171413] sm:text-5xl lg:text-6xl">
              Bons rótulos.
              <span className="mt-2 block text-[#7b5a45]">Boas descobertas.</span>
            </h1>
            <p className="mt-5 max-w-lg text-sm leading-6 text-[#53453f] sm:text-base">
              Uma seleção de bebidas para descobrir novos sabores, conhecer boas histórias e encontrar o próximo rótulo para levar para casa.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button href="/bebidas">Explorar bebidas</Button>
              <Button href="/historias" variant="secondary">
                Ver histórias
              </Button>
            </div>
          </div>

          <div className="relative min-h-[360px]">
            <img
              src="/img/background.jpeg"
              alt="Mesa com garrafas e taças de bebida"
              className="h-full w-full object-cover"
            />
            <div className="absolute bottom-4 left-4 rounded-full border border-white/40 bg-[#f2ece7]/80 px-3 py-2 text-[11px] uppercase tracking-[0.22em] text-[#231f1d] backdrop-blur-sm">
              Curadoria semanal
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
