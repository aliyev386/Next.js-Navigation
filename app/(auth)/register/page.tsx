"use client" 
import { useState } from "react"
import { useRouter } from "next/navigation"

const Register = () => {
  const router = useRouter()
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Register data:", form)
    router.push("/")
  }

  return (
    <div className="w-full min-h-screen h-fit flex justify-center items-center p-5">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm border rounded-2xl p-6 flex flex-col gap-4"
      >
        <h1 className="text-2xl font-bold text-center mb-2">Register</h1>

        <input
          type="text"
          name="name"
          placeholder="Ad Soyad"
          value={form.name}
          onChange={handleChange}
          className="border rounded-lg px-4 py-2"
          required
        />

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

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={form.confirmPassword}
          onChange={handleChange}
          className="border rounded-lg px-4 py-2"
          required
        />

        <button
          type="submit"
          className="bg-blue-900 text-white rounded-lg px-4 py-2 mt-2"
        >
          Register
        </button>
      </form>
    </div>
  )
}

export default Register
