import { prisma } from "@/lib/prisma"
import { NextRequest, NextResponse } from "next/server"

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const body = await req.json()
  const { nome, descricao, preco, estoque, categoria, imagem, ativo } = body

  const produto = await prisma.produto.update({
    where: { id },
    data: { nome, descricao, preco: Number(preco), estoque: Number(estoque), categoria, imagem, ativo },
  })

  return NextResponse.json(produto)
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  await prisma.produto.update({ where: { id }, data: { ativo: false } })
  return NextResponse.json({ ok: true })
}
