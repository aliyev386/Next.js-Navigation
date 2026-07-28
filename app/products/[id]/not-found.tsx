import Link from "next/link"

const ProductNotFound = () => {
  return (
    <div className="w-full min-h-screen h-fit flex flex-col justify-center items-center gap-4 text-center">
      <h1 className="text-3xl font-bold">Mehsul tapilmadi</h1>
      <p className="text-zinc-500">Axtardiginiz mehsul movcud deyil ve ya silinib.</p>
      <Link href="/" className="bg-blue-900 text-white px-5 py-2 rounded-lg">
        Ana sehifeye qayit
      </Link>
    </div>
  )
}

export default ProductNotFound
