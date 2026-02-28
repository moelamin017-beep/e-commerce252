import * as z from "zod"

export const checkoutSchema = z.object({
    city: z.string().nonempty("city is Required").min(3),
    datelis: z.string().nonempty("datelis is Required").min(3),
    phone: z.string().nonempty("Phone is Required").regex(/^01[0125][0-9]{8}$/, "Phone Number must be Egyption")
})

export type checkoutSchemaType = z.infer<typeof checkoutSchema>