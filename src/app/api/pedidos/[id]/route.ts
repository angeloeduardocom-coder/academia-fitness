import { prisma } from "@/lib/prisma"
import { NextRequest, NextResponse } from "next/server"

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const { status } = await req.json()

  const pedido = await prisma.pedido.update({
    where: { id },
    data: { status },
  })

  return NextResponse.json(pedido)
}
