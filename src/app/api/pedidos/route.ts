import { prisma } from "@/lib/prisma"
import { NextRequest, NextResponse } from "next/server"

export async function GET() {
  const pedidos = await prisma.pedido.findMany({
    include: { itens: { include: { produto: true } } },
    orderBy: { criadoEm: "desc" },
  })
  return NextResponse.json(pedidos)
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const { clienteNome, clienteTel, itens, observacao } = body

  if (!clienteNome || !clienteTel || !itens?.length) {
    return NextResponse.json({ error: "Dados incompletos" }, { status: 400 })
  }

  const total = itens.reduce(
    (acc: number, item: { preco: number; quantidade: number }) => acc + item.preco * item.quantidade,
    0
  )

  const pedido = await prisma.pedido.create({
    data: {
      clienteNome,
      clienteTel,
      observacao,
      total,
      itens: {
        create: itens.map((item: { produtoId: string; quantidade: number; preco: number }) => ({
          produtoId: item.produtoId,
          quantidade: item.quantidade,
          preco: item.preco,
        })),
      },
    },
    include: { itens: { include: { produto: true } } },
  })

  return NextResponse.json(pedido, { status: 201 })
}
