import { cn } from "@/lib/utils"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
    Field,
    FieldDescription,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { registerUser } from "./actions"
import { useActionState } from "react"
import Image from "next/image"

const initialState = {
    error: "",
}

export function RegisterForm({
    className,
    ...props
}: React.ComponentProps<"div">) {
    const [state, formAction, pending] = useActionState(
        registerUser,
        initialState
    )
    return (
        <div className={cn("flex flex-col gap-6", className)} {...props}>
            <Card className="overflow-hidden p-0">
                <CardContent className="grid p-0 md:grid-cols-2">
                    <form action={formAction} className="p-6 md:p-8">
                        <FieldGroup>
                            <div className="flex flex-col items-center gap-2 text-center">
                                <h1 className="text-2xl font-bold">Create your account</h1>
                                <p className="text-sm text-balance text-muted-foreground">
                                    Enter your email below to create your account
                                </p>
                            </div>

                            <div className="flex items-center">
                                {state.error && (
                                    <p className="text-sm text-destructive">
                                        {state.error}
                                    </p>
                                )}
                            </div>

                            <Field>
                                <FieldLabel htmlFor="name">Name</FieldLabel>
                                <Input
                                    id="name"
                                    name="name"
                                    type="name"
                                    placeholder="John Doe"
                                    required
                                />
                            </Field>

                            <Field>
                                <FieldLabel htmlFor="email">Email</FieldLabel>
                                <Input
                                    id="email"
                                    name="email"
                                    type="email"
                                    placeholder="email@example.com"
                                    required
                                />
                            </Field>
                            <Field>
                                <Field className="grid grid-cols-2 gap-4">
                                    <Field>
                                        <FieldLabel htmlFor="password">Password</FieldLabel>
                                        <Input id="password" name="password" type="password" placeholder="••••••••" required />
                                    </Field>
                                    <Field>
                                        <FieldLabel htmlFor="confirmPassword">
                                            Confirm Password
                                        </FieldLabel>
                                        <Input id="confirmPassword" name="confirmPassword" type="password" placeholder="••••••••" required />
                                    </Field>
                                </Field>
                                <FieldDescription>
                                    Must be at least 8 characters long.
                                </FieldDescription>
                            </Field>
                            <Field>
                                <Button type="submit" disabled={pending}>
                                    {pending ? "Creating account..." : "Create account"}
                                </Button>
                            </Field>
                            <FieldDescription className="text-center">
                                Already have an account? <Link href="/login">Sign in</Link>
                            </FieldDescription>
                        </FieldGroup>
                    </form>
                    <div className="relative hidden bg-muted md:block">
                        <Image
                            src="https://images.unsplash.com/photo-1497366811353-6870744d04b2"
                            alt="Task Management Workspace"
                            fill
                            priority
                            sizes="50vw"
                            className="object-cover"
                        />
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
