import Link from "next/link"
import type { ProductsResponse } from "@/lib/types"

const Home = async () => {
  const res = await fetch("https://dummyjson.com/products?limit=30")

  if (!res.ok) {
    throw new Error("Məhsullar yüklənərkən xəta baş verdi")
  }

  const { products }: ProductsResponse = await res.json()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">      
      <div className="mb-8 border-b pb-4">
        <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
          Mehsullar
        </h1>
        <p className="mt-1 text-sm text-zinc-500">
          En son elave olunan kolleksiyamizla tanis olun.
        </p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((item) => (
          <Link
            key={item.id}
            href={`/products/${item.id}`}
            className="group flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white dark:bg-zinc-900 dark:border-zinc-800 p-4 transition-all duration-300 hover:shadow-xl hover:border-zinc-300 dark:hover:border-zinc-700 hover:-translate-y-1"
          >
            <div>            
              <div className="relative w-full h-48 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 overflow-hidden flex items-center justify-center p-4">
                <img
                  className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  src={item.thumbnail}
                  alt={item.title}
                />
              </div>
            
              <div className="mt-4">
                <h2 className="font-semibold text-lg text-zinc-900 dark:text-zinc-100 line-clamp-1 group-hover:text-blue-600 transition-colors">
                  {item.title}
                </h2>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>            
            <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
              <div>
                <span className="text-xs text-zinc-400 block">Qiymət</span>
                <span className="text-lg font-bold text-zinc-900 dark:text-white">
                  ${item.price}
                </span>
              </div>
              <span className="text-xs font-medium px-3 py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                Bax
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Home