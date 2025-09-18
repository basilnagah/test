'use client'
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { CheckoutSchema, CheckOutType } from "@/schema/checkout.schema";
import { makeonlinePayment } from "@/api/checkout.api";
import { useParams } from "next/navigation";



export default function CheckOut() {

    const { id }: { id: string } = useParams()



    const myForm = useForm<CheckOutType>({
        defaultValues: {
            details: '',
            phone: '',
            city: ''
        },
        resolver: zodResolver(CheckoutSchema),
        mode: 'all'
    })



    async function handleCheckOut(values: CheckOutType) {

        const data = await makeonlinePayment(id, 'http://localhost:3000/', values)
        if(data.status=='success'){
            window.location.href=data.session.url
        }
    }




    return <>
        <div className="w-1/2 mx-auto my-12">

            <h1 className="text-3xl font-semibold">Login Now:</h1>

            <Form {...myForm}>

                <form onSubmit={myForm.handleSubmit(handleCheckOut)} className="space-y-6">




                    {/* details */}
                    <FormField
                        control={myForm.control}
                        name="details"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Details:</FormLabel>
                                <FormControl>
                                    <Input  {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    {/* phone */}
                    <FormField
                        control={myForm.control}
                        name="phone"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Phone:</FormLabel>
                                <FormControl>
                                    <div className="relative">
                                        <Input  {...field} />
                                    </div>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    {/* city */}
                    <FormField
                        control={myForm.control}
                        name="city"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>City:</FormLabel>
                                <FormControl>
                                    <div className="relative">
                                        <Input  {...field} />
                                    </div>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <div className="flex justify-between items-center">
                        <Button className="bg-blue-500">proceed to payment</Button>
                    </div>

                </form>

            </Form>


        </div>


    </>
}
