import { prisma } from "@/lib/prisma"
import Link from "next/link"

export default async function AdminDashboard() {
  const [totalProdutos, totalPedidos, pedidosPendentes] = await Promise.all([
    prisma.produto.count({ where: { ativo: true } }),
    prisma.pedido.count(),
    prisma.pedido.count({ where: { status: "pendente" } }),
  ])

  const pedidosRecentes = await prisma.pedido.findMany({
    take: 5,
    orderBy: { criadoEm: "desc" },
    include: { itens: true },
  })

  const cards = [
    { label: "Produtos ativos", value: totalProdutos, href: "/admin/produtos", cor: "bg-blue-500" },
    { label: "Total de pedidos", value: totalPedidos, href: "/admin/pedidos", cor: "bg-green-500" },
    { label: "Pedidos pendentes", value: pedidosPendentes, href: "/admin/pedidos", cor: "bg-yellow-500" },
  ]

  return (
    <div className="max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-8">Dashboard</h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
        {cards.map((card) => (
          <Link key={card.label} href={card.href}>
            <div className={`${card.cor} text-white rounded-xl p-6 hover:opacity-90 transition-opacity`}>
              <p className="text-sm font-medium opacity-80">{card.label}</p>
              <p className="text-4xl font-bold mt-2">{card.value}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-800">Pedidos recentes</h3>
          <Link href="/admin/pedidos" className="text-sm text-yellow-500 hover:underline">Ver todos →</Link>
        </div>
        {pedidosRecentes.length === 0 ? (
          <p className="text-gray-400 text-sm">Nenhum pedido ainda.</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-gray-400 border-b">
                <th className="text-left pb-2">Cliente</th>
                <th className="text-left pb-2">Telefone</th>
                <th className="text-left pb-2">Itens</th>
                <th className="text-left pb-2">Total</th>
                <th className="text-left pb-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {pedidosRecentes.map((p) => (
                <tr key={p.id} className="border-b last:border-0 hover:bg-gray-50">
                  <td className="py-3 font-medium">{p.clienteNome}</td>
                  <td className="py-3 text-gray-500">{p.clienteTel}</td>
                  <td className="py-3 text-gray-500">{p.itens.length}</td>
                  <td className="py-3 font-semibold">R$ {p.total.toFixed(2).replace(".", ",")}</td>
                  <td className="py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      p.status === "pendente" ? "bg-yellow-100 text-yellow-700" :
                      p.status === "confirmado" ? "bg-blue-100 text-blue-700" :
                      p.status === "entregue" ? "bg-green-100 text-green-700" :
                      "bg-gray-100 text-gray-600"
                    }`}>
                      {p.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
