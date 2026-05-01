import { getCheckoutSession } from "@/actions/stripeActions";
import PaymentStatus from "@/screens/payment-status";
import { updateCheckoutData } from "@/actions/stripeActions";

export default async function PaymentStatusPage({searchParams}){
    const {session_id} = await searchParams
    const session = await getCheckoutSession(session_id)
    
    const updatedResObj ={
        address: session?.collected_information.shipping_details?.address?.line1,
        city: session?.collected_information.shipping_details?.address?.city,
        customerId: session?.metadata?.customerId,
        customerEmail: session?.customer_email,
        SODateTime: session?.created,
        grandTotalPrice: session?.amount_total/100,
        paymentMode: session?.payment_method_types[0],
        products: JSON.parse(session?.metadata?.products)
    }
    console.log(updatedResObj);
    const response = await updateCheckoutData(updatedResObj)
    
    return(
        <>
            <PaymentStatus session={response?.message}/>
        </>
    )
}