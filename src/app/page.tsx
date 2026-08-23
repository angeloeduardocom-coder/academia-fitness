import { prisma } from "@/lib/prisma"
import Link from "next/link"

export default async function Home() {
  const produtos = await prisma.produto.findMany({
    where: { ativo: true },
    orderBy: { criadoEm: "desc" },
  })

  const categorias = [...new Set(produtos.map((p) => p.categoria))]

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-black text-white px-6 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Academia Fitness</h1>
        <nav className="flex gap-4 text-sm">
          <Link href="/admin" className="hover:text-yellow-400 transition-colors">
            Admin
          </Link>
        </nav>
      </header>

      {/* Hero */}
      <section className="bg-yellow-400 px-6 py-16 text-center">
        <h2 className="text-4xl font-extrabold text-black mb-3">Transforme seu corpo</h2>
        <p className="text-black/70 text-lg">Suplementos, equipamentos e planos para o seu treino</p>
      </section>

      {/* Produtos */}
      <main className="max-w-6xl mx-auto px-6 py-12">
        {categorias.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <p className="text-xl">Nenhum produto cadastrado ainda.</p>
            <Link href="/admin/produtos/novo" className="mt-4 inline-block text-yellow-500 hover:underline">
              Cadastrar primeiro produto →
            </Link>
          </div>
        ) : (
          categorias.map((cat) => (
            <div key={cat} className="mb-12">
              <h3 className="text-xl font-bold text-gray-800 mb-6 uppercase tracking-wide border-b-2 border-yellow-400 pb-2">
                {cat}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {produtos
                  .filter((p) => p.categoria === cat)
                  .map((produto) => (
                    <div
                      key={produto.id}
                      className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 overflow-hidden"
                    >
                      {produto.imagem ? (
                        <img src={produto.imagem} alt={produto.nome} className="w-full h-48 object-cover" />
                      ) : (
                        <div className="w-full h-48 bg-gray-100 flex items-center justify-center text-gray-300 text-4xl">
                          🏋️
                        </div>
                      )}
                      <div className="p-4">
                        <h4 className="font-semibold text-gray-900">{produto.nome}</h4>
                        {produto.descricao && (
                          <p className="text-sm text-gray-500 mt-1 line-clamp-2">{produto.descricao}</p>
                        )}
                        <div className="mt-3 flex items-center justify-between">
                          <span className="text-lg font-bold text-yellow-500">
                            R$ {produto.preco.toFixed(2).replace(".", ",")}
                          </span>
                          <span className="text-xs text-gray-400">Estoque: {produto.estoque}</span>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          ))
        )}
      </main>

      <footer className="bg-gray-900 text-gray-400 text-center py-6 text-sm mt-auto">
        © {new Date().getFullYear()} Academia Fitness. Todos os direitos reservados.
      </footer>
    </div>
  )
}
