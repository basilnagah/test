import { CheckOutType } from "@/schema/checkout.schema";
import getMyToken from "@/utilities/GetMyToken";

export async function makeonlinePayment(cartId: string, url: string , formData:CheckOutType) {

    const token = await getMyToken()

    if (!token) {
        throw new Error('login first')
    }

    const response = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?${url}`, {
        method: 'POST',
        headers: { 
            token:`${token}`,
            "Content-Type":"application/json"
        },
        body:JSON.stringify({ 
            shippingAddress:formData
         })
    })

    const data = await response.json()

    return data
}