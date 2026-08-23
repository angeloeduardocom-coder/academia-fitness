import { prisma } from "@/lib/prisma"
import Link from "next/link"

export default async function ProdutosAdmin() {
  const produtos = await prisma.produto.findMany({
    where: { ativo: true },
    orderBy: { criadoEm: "desc" },
  })

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-gray-800">Produtos</h2>
        <Link
          href="/admin/produtos/novo"
          className="bg-black text-white px-4 py-2 rounded-lg text-sm hover:bg-yellow-400 hover:text-black transition-colors font-medium"
        >
          + Novo produto
        </Link>
      </div>

      {produtos.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl border border-gray-100">
          <p className="text-gray-400">Nenhum produto cadastrado.</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr className="text-gray-500 text-xs uppercase tracking-wide">
                <th className="text-left px-4 py-3">Nome</th>
                <th className="text-left px-4 py-3">Categoria</th>
                <th className="text-left px-4 py-3">Preço</th>
                <th className="text-left px-4 py-3">Estoque</th>
                <th className="text-left px-4 py-3">Ações</th>
              </tr>
            </thead>
            <tbody>
              {produtos.map((p) => (
                <tr key={p.id} className="border-t border-gray-50 hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-900">{p.nome}</td>
                  <td className="px-4 py-3 text-gray-500">{p.categoria}</td>
                  <td className="px-4 py-3 font-semibold text-yellow-600">
                    R$ {p.preco.toFixed(2).replace(".", ",")}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs ${p.estoque > 0 ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"}`}>
                      {p.estoque}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <Link href={`/admin/produtos/${p.id}`} className="text-blue-500 hover:underline mr-3">
                      Editar
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
