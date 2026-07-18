'use client'

import { useState, useMemo } from 'react'
import { Plus, Search, Pencil, Trash2, MoreHorizontal, UserCheck, UserX, Eye, EyeOff } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from '@/components/ui/table'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

/** 对齐后端 BaseUser，username 即手机号 */
interface User {
  id: number
  username: string
  phone: string
  email: string
  is_active: boolean
  created_at: string
}

interface UserFormData {
  username: string
  phone: string
  email: string
  password: string
  is_active: boolean
}

const initialUsers: User[] = [
  { id: 1, username: '13800138001', phone: '13800138001', email: 'zhangsan@example.com', is_active: true, created_at: '2024-01-15' },
  { id: 2, username: '13800138002', phone: '13800138002', email: 'lisi@example.com', is_active: true, created_at: '2024-02-20' },
  { id: 3, username: '13800138003', phone: '13800138003', email: 'wangwu@example.com', is_active: false, created_at: '2024-03-10' },
  { id: 4, username: '13800138004', phone: '13800138004', email: 'zhaoliu@example.com', is_active: false, created_at: '2024-04-05' },
  { id: 5, username: '13800138005', phone: '13800138005', email: 'sunqi@example.com', is_active: true, created_at: '2024-05-12' },
]

export default function UserManagementPage() {
  const [users, setUsers] = useState<User[]>(initialUsers)
  const [searchQuery, setSearchQuery] = useState('')
  const [isSheetOpen, setIsSheetOpen] = useState(false)
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState<UserFormData>({
    username: '',
    phone: '',
    email: '',
    password: '',
    is_active: true,
  })

  const filteredUsers = useMemo(() => {
    if (!searchQuery.trim()) return users
    const query = searchQuery.toLowerCase()
    return users.filter(
      (user) =>
        user.username.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query)
    )
  }, [users, searchQuery])

  const handleOpenCreate = () => {
    setEditingUser(null)
    setFormData({ username: '', phone: '', email: '', password: '', is_active: true })
    setIsSheetOpen(true)
  }

  const handleOpenEdit = (user: User) => {
    setEditingUser(user)
    setFormData({
      username: user.username,
      phone: user.phone,
      email: user.email,
      password: '',
      is_active: user.is_active,
    })
    setIsSheetOpen(true)
  }

  const handleClose = () => {
    setIsSheetOpen(false)
    setEditingUser(null)
    setFormData({ username: '', phone: '', email: '', password: '', is_active: true })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (editingUser) {
      setUsers((prev) =>
        prev.map((u) =>
          u.id === editingUser.id
            ? { ...u, username: formData.username, phone: formData.phone, email: formData.email, is_active: formData.is_active }
            : u
        )
      )
    } else {
      const newUser: User = {
        id: Math.max(...users.map((u) => u.id), 0) + 1,
        username: formData.username,
        phone: formData.phone,
        email: formData.email,
        is_active: formData.is_active,
        created_at: new Date().toISOString().split('T')[0],
      }
      setUsers((prev) => [...prev, newUser])
    }

    handleClose()
  }

  const handleDelete = (userId: number) => {
    setUsers((prev) => prev.filter((u) => u.id !== userId))
  }

  const getStatusBadge = (is_active: boolean) => {
    return is_active ? (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
        <UserCheck className="w-4 h-4" />
        正常
      </span>
    ) : (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400">
        <UserX className="w-4 h-4" />
        已封禁
      </span>
    )
  }

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-bold">用户管理</h1>
          <p className="text-sm text-muted-foreground">管理所有用户账户</p>
        </div>
        <Dialog open={isSheetOpen} onOpenChange={setIsSheetOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader className="mb-4">
              <DialogTitle>{editingUser ? '编辑用户' : '添加用户'}</DialogTitle>
              <DialogDescription>
                {editingUser ? '修改用户信息' : '填写用户信息来创建新账户'}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <label htmlFor="username" className="text-sm font-medium leading-none">
                  用户名（手机号）
                </label>
                <Input
                  id="username"
                  type="tel"
                  placeholder="请输入手机号作为用户名"
                  value={formData.username}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, username: e.target.value, phone: e.target.value }))
                  }
                  required
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium leading-none">
                  邮箱
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="请输入邮箱"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, email: e.target.value }))
                  }
                  required
                />
              </div>
              {!editingUser && (
                <div className="space-y-2">
                  <label htmlFor="password" className="text-sm font-medium leading-none">
                    密码
                  </label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="请输入密码"
                      value={formData.password}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, password: e.target.value }))
                      }
                      required
                      className="pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>
              )}
              <div className="space-y-2">
                <label htmlFor="is_active" className="text-sm font-medium leading-none">
                  账户状态
                </label>
                <Select
                  value={formData.is_active ? 'active' : 'banned'}
                  onValueChange={(value: string) =>
                    setFormData((prev) => ({ ...prev, is_active: value === 'active' }))
                  }
                >
                  <SelectTrigger id="is_active">
                    <SelectValue placeholder="选择状态" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">正常</SelectItem>
                    <SelectItem value="banned">已封禁</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <DialogFooter className="gap-2">
                <Button type="button" variant="outline" onClick={handleClose}>
                  取消
                </Button>
                <Button type="submit">{editingUser ? '保存' : '创建'}</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
        <Button onClick={handleOpenCreate}>
          <Plus className="w-4 h-4 mr-2" />
          添加用户
        </Button>
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="搜索用户名或邮箱..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-9"
        />
      </div>

      {/* Table */}
      <div className="border rounded-lg bg-card max-h-[calc(100vh-16rem)] overflow-y-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>用户名</TableHead>
              <TableHead>邮箱</TableHead>
              <TableHead>状态</TableHead>
              <TableHead>注册时间</TableHead>
              <TableHead className="text-right">操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredUsers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center">
                  {searchQuery ? '未找到匹配的用户' : '暂无用户数据'}
                </TableCell>
              </TableRow>
            ) : (
              filteredUsers.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>{user.id}</TableCell>
                  <TableCell>{user.username}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{getStatusBadge(user.is_active)}</TableCell>
                  <TableCell className="text-muted-foreground">{user.created_at}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        onClick={() => handleOpenEdit(user)}
                      >
                        <Pencil className="w-4 h-4" />
                      </Button>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon-sm">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            className="text-destructive"
                            onClick={() => handleDelete(user.id)}
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            删除
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Footer Stats */}
      <div className="mt-4 text-sm text-muted-foreground">
        共 {filteredUsers.length} 位用户
      </div>
    </div>
  )
}
