import Link from "next/link"

const NotFound = () => {
  return (
    <div className="w-full min-h-screen h-fit flex flex-col justify-center items-center gap-4 text-center">
      <h1 className="text-3xl font-bold">404 - Sehife tapilmadi</h1>
      <Link href="/" className="bg-blue-900 text-white px-5 py-2 rounded-lg">
        Ana sehifeye qayit
      </Link>
    </div>
  )
}

export default NotFound
