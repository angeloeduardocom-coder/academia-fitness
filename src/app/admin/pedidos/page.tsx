"use client"

import { useEffect, useState } from "react"

type ItemPedido = { id: string; quantidade: number; preco: number; produto: { nome: string } }
type Pedido = {
  id: string; clienteNome: string; clienteTel: string
  status: string; total: number; observacao?: string
  criadoEm: string; itens: ItemPedido[]
}

const STATUS_OPTIONS = ["pendente", "confirmado", "em preparo", "entregue", "cancelado"]

export default function PedidosAdmin() {
  const [pedidos, setPedidos] = useState<Pedido[]>([])
  const [loading, setLoading] = useState(true)

  const carregar = async () => {
    const res = await fetch("/api/pedidos")
    setPedidos(await res.json())
    setLoading(false)
  }

  const atualizarStatus = async (id: string, status: string) => {
    await fetch(`/api/pedidos/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    })
    carregar()
  }

  useEffect(() => { carregar() }, [])

  if (loading) return <div className="text-center py-20 text-gray-400">Carregando...</div>

  return (
    <div className="max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-8">Pedidos</h2>
      {pedidos.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl border border-gray-100">
          <p className="text-gray-400">Nenhum pedido ainda.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {pedidos.map((p) => (
            <div key={p.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <p className="font-semibold text-gray-900">{p.clienteNome}</p>
                  <p className="text-sm text-gray-500">{p.clienteTel}</p>
                  {p.observacao && <p className="text-xs text-gray-400 mt-1">Obs: {p.observacao}</p>}
                  <p className="text-xs text-gray-400 mt-1">
                    {new Date(p.criadoEm).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" })}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-lg font-bold text-yellow-600">
                    R$ {p.total.toFixed(2).replace(".", ",")}
                  </span>
                  <select
                    value={p.status}
                    onChange={(e) => atualizarStatus(p.id, e.target.value)}
                    className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="mt-4 border-t border-gray-50 pt-3">
                <p className="text-xs text-gray-400 mb-2 font-medium uppercase">Itens</p>
                <ul className="space-y-1">
                  {p.itens.map((item) => (
                    <li key={item.id} className="text-sm text-gray-700 flex justify-between">
                      <span>{item.quantidade}x {item.produto.nome}</span>
                      <span className="text-gray-500">R$ {(item.preco * item.quantidade).toFixed(2).replace(".", ",")}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
