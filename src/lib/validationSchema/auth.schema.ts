import * as z from "zod"

export const registerSchema = z.object({
    name: z.string().nonempty("Name is Required").min(3, "Name must be atleast 3 characters").max(15, "Name must not exceed 15 characters"),
    email: z.email({ error: "Email is Required" }),
    password: z.string().nonempty("Password is Required").regex(/^\w{6,}$/, "Password must be atleast 6 characters"),
    rePassword: z.string().nonempty("RePassword is Required"),
    phone: z.string().nonempty("Phone is Required").regex(/^01[0125][0-9]{8}$/, "Phone Number must be Egyption")
}).refine((object) => object.password == object.rePassword, {
    path: ["rePassword"],
    error: "RePassword and Password must match"
})

export type registerSchemaType=z.infer<typeof registerSchema>


export const loginSchema = z.object({
    email: z.email({ error: "Email is Required" }),
    password: z.string().nonempty("Password is Required").regex(/^\w{6,}$/, "Password must be atleast 6 characters"),
})


export type loginSchemaType=z.infer<typeof loginSchema>