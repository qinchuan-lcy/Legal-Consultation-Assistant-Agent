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
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

import Link from "next/link"


interface RegisterFormData {
  username: string
  email: string
  password: string
  confirmPassword: string
}

interface FormErrors {
  username?: string
  email?: string
  password?: string
  confirmPassword?: string
}

function validatePassword(password: string): string | undefined {
  if (password.length < 8) return "密码长度至少8位"
  if (!/[A-Za-z]/.test(password)) return "密码必须包含字母"
  if (!/\d/.test(password)) return "密码必须包含数字"
  return undefined
}

export default function RegisterPage({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [formData, setFormData] = useState<RegisterFormData>({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  })
  const [errors, setErrors] = useState<FormErrors>({})

  const handleChange = (field: keyof RegisterFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    // 清除对应字段的错误
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.username.trim()) {
      newErrors.username = "请输入用户名"
    } else if (!/^1[3-9]\d{9}$/.test(formData.username)) {
      newErrors.username = "用户名必须为11位手机号"
    }

    if (!formData.email.trim()) {
      newErrors.email = "请输入邮箱"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "请输入有效的邮箱地址"
    }

    const passwordError = validatePassword(formData.password)
    if (passwordError) {
      newErrors.password = passwordError
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "请确认密码"
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "两次输入的密码不一致"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      // TODO: 调用注册 API
      console.log("注册数据:", { ...formData, phone: formData.username })
    }
  }

  return (
    <div className="flex min-h-svh flex-col items-center justify-center bg-muted p-6 md:p-10">
        <div className={cn("flex flex-col gap-6", className)} {...props}>
        <Card>
            <CardHeader className="text-center">
            <CardTitle className="text-xl">创建您的账号</CardTitle>
            <CardDescription>
                输入您的用户名、邮箱，以此创建您的账号
            </CardDescription>
            </CardHeader>
            <CardContent>
            <form onSubmit={handleSubmit}>
                <FieldGroup>
                <Field>
                    <FieldLabel htmlFor="username">用户名</FieldLabel>
                    <Input
                    id="username"
                    type="tel"
                    placeholder="请输入手机号"
                    value={formData.username}
                    onChange={(e) => handleChange("username", e.target.value)}
                    required
                    />
                    {errors.username ? (
                      <FieldError>{errors.username}</FieldError>
                    ) : (
                      <FieldDescription>用户名即为手机号（11位）</FieldDescription>
                    )}
                </Field>
                <Field>
                    <FieldLabel htmlFor="email">邮箱</FieldLabel>
                    <Input
                    id="email"
                    type="email"
                    placeholder="m@example.com"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    required
                    />
                    {errors.email && <FieldError>{errors.email}</FieldError>}
                </Field>
                <Field>
                    <Field className="grid grid-cols-2 gap-4">
                    <Field>
                        <FieldLabel htmlFor="password">密码</FieldLabel>
                        <div className="relative">
                        <Input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            value={formData.password}
                            onChange={(e) => handleChange("password", e.target.value)}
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
                        {errors.password ? (
                          <FieldError>{errors.password}</FieldError>
                        ) : (
                          <FieldDescription>至少8位，需包含字母和数字</FieldDescription>
                        )}
                    </Field>
                    <Field>
                        <FieldLabel htmlFor="confirm-password">
                        确认密码
                        </FieldLabel>
                        <div className="relative">
                        <Input
                            id="confirm-password"
                            type={showConfirmPassword ? "text" : "password"}
                            value={formData.confirmPassword}
                            onChange={(e) => handleChange("confirmPassword", e.target.value)}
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
                        {errors.confirmPassword && (
                          <FieldError>{errors.confirmPassword}</FieldError>
                        )}
                    </Field>
                    </Field>
                </Field>
                <Field>
                    <Button type="submit">创建账号</Button>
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
