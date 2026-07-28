const LoadingProduct = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-pulse">
      
      <div className="w-32 h-4 bg-zinc-200 dark:bg-zinc-800 rounded-md mb-6" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        
        <div className="space-y-4">
          <div className="w-full h-[380px] sm:h-[450px] bg-zinc-200 dark:bg-zinc-800 rounded-3xl" />
          <div className="flex gap-3">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="w-20 h-20 bg-zinc-200 dark:bg-zinc-800 rounded-2xl flex-shrink-0" />
            ))}
          </div>
        </div>
        <div className="space-y-6">
          <div>
            <div className="w-24 h-4 bg-zinc-200 dark:bg-zinc-800 rounded-md mb-2" />
            <div className="w-3/4 h-8 bg-zinc-200 dark:bg-zinc-800 rounded-xl mb-4" />
            <div className="flex items-center gap-3">
              <div className="w-20 h-8 bg-zinc-200 dark:bg-zinc-800 rounded-lg" />
              <div className="w-16 h-6 bg-zinc-200 dark:bg-zinc-800 rounded-lg" />
            </div>
          </div>
          <div className="space-y-2">
            <div className="w-full h-4 bg-zinc-200 dark:bg-zinc-800 rounded-md" />
            <div className="w-5/6 h-4 bg-zinc-200 dark:bg-zinc-800 rounded-md" />
            <div className="w-4/6 h-4 bg-zinc-200 dark:bg-zinc-800 rounded-md" />
          </div>
          <div className="w-full h-12 bg-zinc-200 dark:bg-zinc-800 rounded-2xl pt-4" />
          <div className="grid grid-cols-2 gap-4 pt-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-16 bg-zinc-200 dark:bg-zinc-800 rounded-xl" />
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}

export default LoadingProduct