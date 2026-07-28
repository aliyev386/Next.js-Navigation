"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

const Login = () => {
  const router = useRouter()
  const [form, setForm] = useState({
    email: "",
    password: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Login data:", form)
    router.push("/")
  }

  return (
    <div className="w-full min-h-screen h-fit flex justify-center items-center p-5">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm border rounded-2xl p-6 flex flex-col gap-4"
      >
        <h1 className="text-2xl font-bold text-center mb-2">Login</h1>

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="border rounded-lg px-4 py-2"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="border rounded-lg px-4 py-2"
          required
        />

        <button
          type="submit"
          className="bg-blue-900 text-white rounded-lg px-4 py-2 mt-2"
        >
          Login
        </button>
      </form>
    </div>
  )
}

export default Login
