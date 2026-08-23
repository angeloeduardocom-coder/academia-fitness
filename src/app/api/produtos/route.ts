import { prisma } from "@/lib/prisma"
import { NextRequest, NextResponse } from "next/server"

export async function GET() {
  const produtos = await prisma.produto.findMany({
    where: { ativo: true },
    orderBy: { nome: "asc" },
  })
  return NextResponse.json(produtos)
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const { nome, descricao, preco, estoque, categoria, imagem } = body

  if (!nome || !preco || !categoria) {
    return NextResponse.json({ error: "Nome, preço e categoria são obrigatórios" }, { status: 400 })
  }

  const produto = await prisma.produto.create({
    data: { nome, descricao, preco: Number(preco), estoque: Number(estoque ?? 0), categoria, imagem },
  })

  return NextResponse.json(produto, { status: 201 })
}
