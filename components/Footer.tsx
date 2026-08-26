import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-[#e7dacc] bg-[#f7f3ee]">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[1.5fr_1fr_1fr] lg:px-8">
        <div>
          <p className="text-base font-semibold uppercase tracking-[0.2em] text-[#171413]">
            Quintal da Bebida
          </p>
          <p className="mt-4 max-w-sm text-sm leading-6 text-[#5f514a]">
            Uma seleção de bebidas para descobrir novos sabores, conhecer boas histórias e levar para casa o próximo rótulo favorito.
          </p>
        </div>

        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#171413]">Explore</p>
          <ul className="mt-4 space-y-2 text-sm text-[#5f514a]">
            <li><Link href="/bebidas">Bebidas</Link></li>
            <li><Link href="/historias">Histórias</Link></li>
            <li><Link href="/#sobre">Sobre nós</Link></li>
          </ul>
        </div>

        <div id="contato">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#171413]">Contato</p>
          <ul className="mt-4 space-y-2 text-sm text-[#5f514a]">
            <li>gkaua1085@gmail.com</li>
            <li>21 99663-4273</li>
            <li>Rio de Janeiro • RJ</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
