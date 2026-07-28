"use client" 
import { useEffect } from "react"

const ProductError = ({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) => {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="w-full min-h-screen h-fit flex flex-col justify-center items-center gap-4 text-center">
      <h2 className="text-2xl font-bold">Bir xeta bas verdi!</h2>
      <p className="text-zinc-500">Mehsul melumati yuklenerken problem yarandi.</p>
      <button
        onClick={() => reset()}
        className="bg-blue-900 text-white px-5 py-2 rounded-lg">
        Yeniden cehd et
      </button>
    </div>
  )
}

export default ProductError
