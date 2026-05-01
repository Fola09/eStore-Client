"use server";

import { revalidatePath } from "next/cache";
import { objectToQueryString } from "./lib/utils";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL

export async function getProducts(searchParams){
    const a = await searchParams
    const filteredParams = {...a}
    
    delete filteredParams.openAccordion
    const res = await fetch(`${BASE_URL}/api/products?${objectToQueryString(filteredParams)}`, {
        next: { revalidate: 0 } // Force fresh data on every request
    })
    const data = await res.json()
    return data
}

export async function getProductTypes(){
    const res = await fetch(`${BASE_URL}/api/products/product-type`)
    const data = await res.json()
    return data
}

export async function getProductById(productId){
    const res = await fetch(`${BASE_URL}/api/products/${productId}`)
    const data = await res.json()
    return data
}