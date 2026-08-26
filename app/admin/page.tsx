import { SectionTitle } from "@/components/SectionTitle";
import { orderStatuses } from "@/lib/data";

const stats = [
  { label: "Produtos", value: "128" },
  { label: "Pedidos", value: "36" },
  { label: "Faturamento", value: "R$ 18.4k" },
  { label: "Estoque baixo", value: "7" }
];

const recentOrders = [
  { id: "#1048", customer: "Laura M.", value: "R$ 148,00", status: "pagamento aprovado" },
  { id: "#1047", customer: "Rafael S.", value: "R$ 96,00", status: "preparando pedido" },
  { id: "#1046", customer: "Bia G.", value: "R$ 214,00", status: "enviado" }
];

export default function AdminPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <SectionTitle
        eyebrow="Admin"
        title="Dashboard do Quintal"
        description="Painel preparado para gestão de produtos, categorias, estoque, pedidos e histórias."
      />

      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <div key={item.label} className="rounded-[22px] border border-[#e7dacc] bg-[#fffdfb] p-5">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#7b5a45]">{item.label}</p>
            <p className="mt-3 text-3xl font-semibold text-[#171413]">{item.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[28px] border border-[#e7dacc] bg-[#fffdfb] p-5">
          <h2 className="text-xl font-semibold text-[#171413]">Pedidos recentes</h2>
          <div className="mt-5 space-y-3">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between gap-3 border-b border-[#f0e5dd] pb-3">
                <div>
                  <p className="text-sm font-medium text-[#171413]">{order.customer}</p>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#7b5a45]">{order.id}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-[#171413]">{order.value}</p>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-[#4d413d]">{order.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[28px] border border-[#e7dacc] bg-[#fffdfb] p-5">
          <h2 className="text-xl font-semibold text-[#171413]">Status do pedido</h2>
          <div className="mt-5 flex flex-wrap gap-2">
            {orderStatuses.map((status) => (
              <span key={status} className="rounded-full border border-[#e5d9cd] bg-[#f7f3ef] px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] text-[#3d322d]">
                {status}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
