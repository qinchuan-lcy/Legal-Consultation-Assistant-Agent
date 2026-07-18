"use client"

import { useState, useMemo } from 'react'
import { Plus, Search, Pencil, Trash2, MoreHorizontal, FileText } from 'lucide-react'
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { FileUpload, FileItem } from '@/components/file-upload'

interface CaseFile {
  id: number
  name: string
  type: string
  createdAt: Date
}

const initialFiles: CaseFile[] = [
  { id: 1, name: '民事判决书_2024第001号', type: 'pdf', createdAt: new Date('2024-01-15') },
  { id: 2, name: '刑事案例汇编_2024', type: 'docx', createdAt: new Date('2024-02-20') },
  { id: 3, name: '交通事故案例集', type: 'pdf', createdAt: new Date('2024-03-10') },
  { id: 4, name: '劳动纠纷典型案例', type: 'xlsx', createdAt: new Date('2024-04-05') },
  { id: 5, name: '合同纠纷判例精选', type: 'pdf', createdAt: new Date('2024-05-12') },
]

export default function CaseBasePage() {
  const [files, setFiles] = useState<CaseFile[]>(initialFiles)
  const [searchQuery, setSearchQuery] = useState('')
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingFile, setEditingFile] = useState<CaseFile | null>(null)
  const [pendingFiles, setPendingFiles] = useState<FileItem[]>([])

  const filteredFiles = useMemo(() => {
    if (!searchQuery.trim()) return files
    const query = searchQuery.toLowerCase()
    return files.filter(
      (file) =>
        file.name.toLowerCase().includes(query) ||
        file.type.toLowerCase().includes(query) ||
        file.id.toString().includes(query)
    )
  }, [files, searchQuery])

  const handleOpenCreate = () => {
    setEditingFile(null)
    setPendingFiles([])
    setIsDialogOpen(true)
  }

  const handleOpenEdit = (file: CaseFile) => {
    setEditingFile(file)
    setPendingFiles([])
    setIsDialogOpen(true)
  }

  const handleClose = () => {
    setIsDialogOpen(false)
    setEditingFile(null)
    setPendingFiles([])
  }

  const handleSubmit = () => {
    if (editingFile) return
    let nextId = Math.max(...files.map((x) => x.id), 0) + 1
    const newFiles: CaseFile[] = pendingFiles.map((f) => ({
      id: nextId++,
      name: f.name,
      type: f.type,
      createdAt: new Date(),
    }))
    setFiles((prev) => [...prev, ...newFiles])
    handleClose()
  }

  const handleDelete = (fileId: number) => {
    setFiles((prev) => prev.filter((f) => f.id !== fileId))
  }

  const getFileTypeBadge = (type: string) => {
    const colors: Record<string, string> = {
      pdf: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
      docx: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
      xlsx: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
    }
    return (
      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${colors[type] || 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300'}`}>
        .{type}
      </span>
    )
  }

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-bold">案例库管理</h1>
          <p className="text-sm text-muted-foreground">管理所有案例文件</p>
        </div>
        <Button onClick={handleOpenCreate}>
          <Plus className="w-4 h-4 mr-2" />
          添加案例
        </Button>
      </div>

      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="搜索文件名、类型或ID..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-9"
        />
      </div>

      <div className="border rounded-lg bg-card max-h-[calc(100vh-16rem)] overflow-y-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>文件名</TableHead>
              <TableHead>文件类型</TableHead>
              <TableHead>添加时间</TableHead>
              <TableHead className="text-right">操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredFiles.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center">
                  {searchQuery ? '未找到匹配的文件' : '暂无文件数据'}
                </TableCell>
              </TableRow>
            ) : (
              filteredFiles.map((file) => (
                <TableRow key={file.id}>
                  <TableCell>{file.id}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-muted-foreground" />
                      {file.name}
                    </div>
                  </TableCell>
                  <TableCell>{getFileTypeBadge(file.type)}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {file.createdAt.toLocaleDateString('zh-CN')}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        onClick={() => handleOpenEdit(file)}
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
                            onClick={() => handleDelete(file.id)}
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

      <div className="mt-4 text-sm text-muted-foreground">
        共 {filteredFiles.length} 个文件
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl flex flex-col max-h-[80vh]">
          <DialogHeader className="shrink-0">
            <DialogTitle>{editingFile ? '编辑案例' : '添加案例'}</DialogTitle>
            <DialogDescription>
              {editingFile ? '修改案例信息' : '上传文件并填写信息来添加新案例'}
            </DialogDescription>
          </DialogHeader>

          <div className="flex-1 overflow-y-auto space-y-6 min-h-0">
            <FileUpload
              files={pendingFiles}
              onChange={setPendingFiles}
            />
          </div>

          <DialogFooter className="shrink-0">
            <Button variant="outline" onClick={handleClose}>
              取消
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={pendingFiles.length === 0 || editingFile !== null}
            >
              添加
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
