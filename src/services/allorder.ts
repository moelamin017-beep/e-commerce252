import { getUserToken } from "@/lib/auth"
const API_URL = process.env.NEXT_PUBLIC_BASE_URL

export async function getAllOrders() {
    const token = await getUserToken()

    if (!token) {
        throw new Error("Yiu are not authorized to do this action")
    }
    const response = await fetch(`${API_URL}/orders/`, {
    })
    const data = await response.json()
    return data
}