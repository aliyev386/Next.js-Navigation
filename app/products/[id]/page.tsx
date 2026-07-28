import { notFound } from "next/navigation"
import Link from "next/link"
import type { Product } from "@/lib/types"

const ProductDetails = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params

  const res = await fetch(`https://dummyjson.com/products/${id}`)

  if (res.status === 404) {
    notFound()
  }

  if (!res.ok) {
    throw new Error("Məhsul məlumatı alınarkən xəta baş verdi")
  }

  const product: Product = await res.json()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            
      <div className="mb-6">
        <Link 
          href="/" 
          className="inline-flex items-center text-sm font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
        >
          ← Məhsullara qayıt
        </Link>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
              
        <div className="space-y-4">
          <div className="relative w-full h-[380px] sm:h-[450px] rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-6 flex items-center justify-center overflow-hidden">
            <img
              className="max-h-full max-w-full object-contain"
              src={product.thumbnail}
              alt={product.title}
            />
            {product.discountPercentage && (
              <span className="absolute top-4 left-4 bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                -{product.discountPercentage}%
              </span>
            )}
          </div>
          
          {product.images && product.images.length > 0 && (
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none">
              {product.images.map((img, i) => (
                <div 
                  key={i} 
                  className="w-20 h-20 flex-shrink-0 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-2 flex items-center justify-center"
                >
                  <img src={img} alt={`${product.title}-${i}`} className="max-h-full max-w-full object-contain" />
                </div>
              ))}
            </div>
          )}
        </div>
        
        <div className="flex flex-col justify-between">
          <div>            
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              <span>{product.category}</span>
              {product.brand && (
                <>
                  <span>•</span>
                  <span>{product.brand}</span>
                </>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-white mt-2">
              {product.title}
            </h1>
            
            <div className="flex items-center gap-4 mt-4">
              <div className="text-3xl font-bold text-zinc-900 dark:text-white">
                ${product.price}
              </div>
              <div className="flex items-center gap-1 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/50 text-amber-700 dark:text-amber-400 text-sm font-semibold px-2.5 py-1 rounded-lg">
                ⭐ {product.rating}
              </div>
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-lg border ${
                product.stock > 0 
                  ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-800/50" 
                  : "bg-red-50 text-red-700 border-red-200 dark:bg-red-950/40 dark:text-red-400 dark:border-red-800/50"
              }`}>
                {product.availabilityStatus || (product.stock > 0 ? "Stokda var" : "Tükənib")}
              </span>
            </div>

            <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base leading-relaxed mt-4">
              {product.description}
            </p>
            
            <div className="mt-6 flex gap-3">
              <button className="flex-1 bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200 font-semibold py-3 px-6 rounded-2xl transition-all active:scale-95 shadow-sm text-sm">
                Səbətə Əlavə Et
              </button>
            </div>

            <div className="mt-8 pt-6 border-t border-zinc-200 dark:border-zinc-800 grid grid-cols-2 gap-4 text-xs">
              <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-100 dark:border-zinc-800">
                <span className="text-zinc-400 block mb-0.5">Çatdırılma</span>
                <span className="font-semibold text-zinc-800 dark:text-zinc-200">{product.shippingInformation || "-"}</span>
              </div>
              <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-100 dark:border-zinc-800">
                <span className="text-zinc-400 block mb-0.5">Zəmanət</span>
                <span className="font-semibold text-zinc-800 dark:text-zinc-200">{product.warrantyInformation || "-"}</span>
              </div>
              <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-100 dark:border-zinc-800">
                <span className="text-zinc-400 block mb-0.5">Geri Qaytarma</span>
                <span className="font-semibold text-zinc-800 dark:text-zinc-200">{product.returnPolicy || "-"}</span>
              </div>
              <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-100 dark:border-zinc-800">
                <span className="text-zinc-400 block mb-0.5">Minimum Sifariş</span>
                <span className="font-semibold text-zinc-800 dark:text-zinc-200">{product.minimumOrderQuantity} ədəd</span>
              </div>
            </div>
            
            <div className="mt-6 space-y-2 text-xs text-zinc-500 dark:text-zinc-400">
              {product.sku && <p><b className="text-zinc-700 dark:text-zinc-300">SKU:</b> {product.sku}</p>}
              {product.dimensions && (
                <p>
                  <b className="text-zinc-700 dark:text-zinc-300">Ölçülər:</b> {product.dimensions.width} x {product.dimensions.height} x {product.dimensions.depth} cm
                </p>
              )}
              {product.tags && product.tags.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5 mt-3">
                  <b className="text-zinc-700 dark:text-zinc-300 mr-1">Teqlər:</b>
                  {product.tags.map((tag, idx) => (
                    <span key={idx} className="bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 px-2 py-0.5 rounded-md text-[11px]">
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

          </div>
        </div>

      </div>

      <div className="mt-16 pt-10 border-t border-zinc-200 dark:border-zinc-800">
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-6">
          Müştəri Rəyləri ({product.reviews?.length || 0})
        </h2>

        {product.reviews && product.reviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {product.reviews.map((review, i) => (
              <div 
                key={i} 
                className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-zinc-200 dark:bg-zinc-700 flex items-center justify-center font-bold text-xs text-zinc-700 dark:text-zinc-200">
                        {review.reviewerName?.charAt(0).toUpperCase()}
                      </div>
                      <span className="font-semibold text-sm text-zinc-900 dark:text-zinc-100">
                        {review.reviewerName}
                      </span>
                    </div>
                    <span className="text-xs font-semibold text-amber-600 dark:text-amber-400">
                      ⭐ {review.rating}
                    </span>
                  </div>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-3 leading-relaxed">
                    "{review.comment}"
                  </p>
                </div>
                <p className="text-[11px] text-zinc-400 mt-4">
                  {new Date(review.date).toLocaleDateString("az-AZ", {
                    year: "numeric",
                    month: "long",
                    day: "numeric"
                  })}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-zinc-500">Hələ ki heç bir rəy yazılmayıb.</p>
        )}
      </div>

    </div>
  )
}

export default ProductDetails