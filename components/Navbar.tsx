import Link from "next/link"

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-zinc-200/80 bg-white/80 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        <Link 
          href="/" 
          className="font-black text-xl tracking-tight text-zinc-900 dark:text-white hover:opacity-80 transition-opacity"
        >
          Shop<span className="text-blue-600">.</span>
        </Link>
        <div className="flex items-center gap-6 text-sm font-medium">
          <Link 
            href="/" 
            className="text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors"
          >
            Home
          </Link>
          <Link 
            href="/login" 
            className="text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors"
          >
            Login
          </Link>
          
          <Link 
            href="/register" 
            className="bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200 px-4 py-2 rounded-xl text-sm font-semibold transition-all active:scale-95 shadow-sm"
          >
            Register
          </Link>
        </div>

      </div>
    </nav>
  )
}

export default Navbar