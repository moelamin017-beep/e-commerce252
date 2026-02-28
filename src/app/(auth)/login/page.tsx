"use client"
import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Spinner } from '@/components/ui/spinner'
import { loginSchema, loginSchemaType } from '@/lib/validationSchema/auth.schema'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { Controller, useForm } from "react-hook-form"
import { toast } from 'sonner'
import { signIn } from "next-auth/react"


export default function Register() {
  const router = useRouter()
  const form = useForm({
    resolver: zodResolver(loginSchema),
    mode: "all",
    defaultValues: {
      email: "",
      password: "",
    }
  })

  async function handleLogin(values: loginSchemaType) {
    // console.log(values);
    // const response = await signInUser(values)
    // console.log(response);
    // if (response.message == "success") {
    //   toast.success("Logged In Successfly")
    //   router.push("/")
    // } else {
    //   toast.error(response.message)
    // }
    const response = await signIn("credentials", {
      email: values.email,
      password: values.password,
      redirect: false,
    })

    if (response?.ok) {
      toast.success("Logged In Successfly")
      router.push("/")
    } else {
      toast.error(response?.error)

    }

  }

  return (
    <>
      <main>
        <div className='container mx-auto p-10'>
          <h1 className='text-4xl font-bold mb-6'>Welcome to ShopMart 🛒</h1>
          <p className='text-xl font-medium'>Login Now!</p>
          <form onSubmit={form.handleSubmit(handleLogin)} className='max-w-4xl mx-auto mt-10 space-y-8'>

            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Email</FieldLabel>
                  <Input
                    type='email'
                    {...field}
                    id={field.name}
                    placeholder="user password"
                  />

                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />
            <Controller
              name="password"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Password</FieldLabel>
                  <Input
                    type='password'
                    {...field}
                    id={field.name}
                    placeholder="user password"
                  />

                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />

            <Button className='w-full cursor-pointer'>
              {form.formState.isSubmitting ? <Spinner /> : "Login"}
            </Button>
          </form>
        </div>
      </main>
    </>
  )
}
