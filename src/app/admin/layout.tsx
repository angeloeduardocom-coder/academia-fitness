import Link from "next/link"

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-black text-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/" className="text-gray-400 hover:text-white text-sm">← Site</Link>
          <span className="text-gray-600">|</span>
          <span className="font-bold">Painel Admin</span>
        </div>
        <nav className="flex gap-6 text-sm">
          <Link href="/admin" className="hover:text-yellow-400 transition-colors">Dashboard</Link>
          <Link href="/admin/produtos" className="hover:text-yellow-400 transition-colors">Produtos</Link>
          <Link href="/admin/pedidos" className="hover:text-yellow-400 transition-colors">Pedidos</Link>
        </nav>
      </header>
      <main className="flex-1 bg-gray-50 p-6">{children}</main>
    </div>
  )
}
