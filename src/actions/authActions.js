"use server";
import { redirect } from "next/navigation";
import { cookies } from "next/headers"

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL
const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 2*60*60
}

export async function registerUser(formData){
    const data = {
        name: formData.get("name"),
        email: formData.get("email"),
        password: formData.get("password")
    }
    const response = await fetch(`${BASE_URL}/api/auth/signup`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })
    if(!response.ok){
        const errRes = await response.json()
        return redirect(`/sign-up?errorMessage=${errRes.message || "Something went wrong"}`)
    }

    const resData = await response.json()
    const cookieStore = await cookies()
    cookieStore.set("jwt_token", resData.token, cookieOptions)
    redirect("/")
}

export async function loginUser(formData){
    const data = {
        email: formData.get("email"),
        password: formData.get("password")
    }

    const response = await fetch(`${BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })
    if(!response.ok){
        const errRes = await response.json()
        return redirect(`/login?errorMessage=${errRes.message || "Something went wrong. Please try again."}`)
    }

    const resData = await response.json()
    const cookieStore = await cookies()
    cookieStore.set("customer_jwt_token", resData.token, cookieOptions)
    redirect("/")
}

export async function getCustomerData(){
    const cookieStore = await cookies()
    const token = cookieStore.get("customer_jwt_token")?.value
    
    const res = await fetch(`${BASE_URL}/api/customer`, {
        credentials: "include",
        headers: {
            Cookie: "customer_jwt_token="+token
        }
    })
    if(!res.ok){
        cookieStore.delete("customer_jwt_token")
    }

    const data = await res.json()
    
    return data
}

export async function logoutUser(){
    const cookieStore = await cookies()
    cookieStore.delete("customer_jwt_token")
}