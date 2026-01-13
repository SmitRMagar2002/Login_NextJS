"use server"

import { cookies } from "next/headers"
import { redirect } from "next/navigation"

export async function login(formData: FormData) {
  const email = formData.get("email")
  const password = formData.get("password")

  if (email === "admin@gmail.com" && password === "admin123") {
    (await cookies()).set("role", "admin", {
      httpOnly: true,
      path: "/",
    })

    redirect("/admin") 
  }


  return {
    error: "Invalid admin email or password",
  }
}
