"use client"

import Link from "next/link";


const Navbar = () => {
  return <header className="py-5 px-7 bg-gray-50 max-w-7xl mx-auto my-2 rounded-3xl">

    <section className="flex justify-between items-center">
      <Link href="/">
        <h3 className="text-3xl font-bold text-slate-900"> Todo App</h3>
      </Link>



      <nav>
        <Link className="hover:underline transition-all" href="/todos">All Todos</Link>
      </nav>

    </section>

   </header>
}

export default Navbar;
