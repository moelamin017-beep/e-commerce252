"use client"
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Spinner } from "../ui/spinner"
import { Controller, useForm } from "react-hook-form"
import { checkoutOnlineSession } from "@/actions/cart.Actions"

export function CheckoutDialog({cartId}:{cartId:string}) {

    const form = useForm({
        defaultValues: {
            shippingAddress: {
                city: "",
                datelis: "",
                phone: ""
            }
        }
    })
    async function handelOnlineCheckout(values: any) {
        console.log(values);
        const data = await checkoutOnlineSession(cartId, values)
        if(data.status== "success"){
            window.location.href=data.session.url
        }
    }
    return (
        <Dialog>
            <form>
                <DialogTrigger asChild>
                    <Button className='w-full text-lg mt-4 cursor-pointer'>
                        Prceed to Checkout
                    </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-sm">
                    <DialogHeader>
                        <DialogTitle>Checkout</DialogTitle>
                        <DialogDescription>
                            Add a shipping adress for your deliveries
                        </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={form.handleSubmit(handelOnlineCheckout)} className=' space-y-6'>

                        <Controller
                            name="shippingAddress.city"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor={field.name}>City</FieldLabel>
                                    <Input
                                        type='text'
                                        {...field}
                                        id={field.name}
                                        placeholder="City"
                                    />

                                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                </Field>
                            )}
                        />
                        <Controller
                            name="shippingAddress.datelis"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor={field.name}>Datelis</FieldLabel>
                                    <Input
                                        type='text'
                                        {...field}
                                        id={field.name}
                                        placeholder="Datelis"
                                    />

                                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                </Field>
                            )}
                        />
                        <Controller
                            name="shippingAddress.phone"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor={field.name}>Phone Number</FieldLabel>
                                    <Input
                                        type='tel'
                                        {...field}
                                        id={field.name}
                                        placeholder="Phone Number"
                                    />

                                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                </Field>
                            )}
                        />


                        <div className="flex gap-3">
                            <Button className=' cursor-pointer grow'>
                                {form.formState.isSubmitting ? <Spinner /> : "Checkout"}
                            </Button>
                            <DialogClose asChild className="grow">
                                <Button variant="outline">Cancel</Button>
                            </DialogClose>
                        </div>
                    </form>
                </DialogContent>
            </form>
        </Dialog>
    )
}

