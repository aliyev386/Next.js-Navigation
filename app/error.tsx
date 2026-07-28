'use client' 
 
import { useEffect } from 'react'
 
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])
 
  return (
    <div className="w-full min-h-screen h-fit flex flex-col justify-center items-center gap-4 text-center">
      <h2 className="text-2xl font-bold">Something went wrong!</h2>
      <button
        onClick={
          () => reset()
        }
        className="bg-blue-900 text-white px-5 py-2 rounded-lg"
      >
        Try again
      </button>
    </div>
  )
}