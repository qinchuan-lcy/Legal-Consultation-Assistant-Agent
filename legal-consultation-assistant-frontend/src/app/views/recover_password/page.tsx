"use client"


import { cn } from "@/lib/utils"
import { Eye, EyeOff } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

import Link from "next/link"


export default function RecoverPasswordPage({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  return (
    <div className="flex min-h-svh flex-col items-center justify-center bg-muted p-6 md:p-10"> 
        <div className={cn("flex flex-col gap-6", className)} {...props}>
        <Card>
            <CardHeader className="text-center">
            <CardTitle className="text-xl">找回密码</CardTitle>
            <CardDescription>
                输入您的邮箱，以此找回密码
            </CardDescription>
            </CardHeader>
            <CardContent>
            <form>
                <FieldGroup>
                <Field>
                    <FieldLabel htmlFor="email">邮箱</FieldLabel>
                    <Input
                    id="email"
                    type="email"
                    placeholder="m@example.com"
                    required
                    />
                </Field>
                <Field>
                    <Field className="grid grid-cols-2 gap-4">
                    <Field>
                        <FieldLabel htmlFor="password">新密码</FieldLabel>
                        <div className="relative">
                        <Input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            required
                            className="pr-10"
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                            {showPassword ? (
                            <EyeOff className="size-4" />
                            ) : (
                            <Eye className="size-4" />
                            )}
                        </button>
                        </div>
                    </Field>
                    <Field>
                        <FieldLabel htmlFor="confirm-password">
                        确认新密码
                        </FieldLabel>
                        <div className="relative">
                        <Input
                            id="confirm-password"
                            type={showConfirmPassword ? "text" : "password"}
                            required
                            className="pr-10"
                        />
                        <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                            {showConfirmPassword ? (
                            <EyeOff className="size-4" />
                            ) : (
                            <Eye className="size-4" />
                            )}
                        </button>
                        </div>
                    </Field>
                    </Field>
                    <FieldDescription>
                    密码长度不少于8个字符
                    </FieldDescription>
                    <Field className="grid grid-cols-2 gap-4">
                    <Field>
                    <FieldLabel htmlFor="verification-code">验证码</FieldLabel>
                    <Input
                    id="verification-code"
                    type="text"
                    placeholder="请输入验证码"
                    required
                    />
                    </Field>
                    <Field>
                    <FieldLabel htmlFor="verification-code-button">获取验证码</FieldLabel>
                    <Button type="submit" className="w-full">点击发送验证码至邮箱</Button>
                    </Field>
                    </Field>
                </Field>

                <Field>
                    <Button type="submit">重置密码</Button>
                    <FieldDescription className="text-center">
                    已有账号? <Link href="/views/login">登录</Link>
                    </FieldDescription>
                </Field>
                </FieldGroup>
            </form>
            </CardContent>
        </Card>
        <FieldDescription className="px-6 text-center">
        点击继续即表示您同意我们的 <a href="#">服务条款</a> 和{" "}
        <a href="#">隐私政策</a>。
        </FieldDescription>
        </div>
    </div>
  )
}



