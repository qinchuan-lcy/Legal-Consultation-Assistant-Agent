import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { UploadCloud, File, X } from "lucide-react";

export interface FileItem {
  name: string;
  type: string;
  size: number;
}

export interface FileUploadProps {
  files: FileItem[];
  onChange: (files: FileItem[]) => void;
}

const FILE_TYPE_OPTIONS = [
  { value: 'pdf', label: 'PDF' },
  { value: 'docx', label: 'Word' },
  { value: 'xlsx', label: 'Excel' },
  { value: 'txt', label: 'TXT' },
];

export function FileUpload({ files, onChange }: FileUploadProps) {
  const [localFiles, setLocalFiles] = useState<File[]>([]);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const newItems: FileItem[] = acceptedFiles.map((f) => ({
      name: f.name,
      type: f.name.split('.').pop()?.toLowerCase() ?? '',
      size: f.size,
    }));
    onChange([...files, ...newItems]);
    setLocalFiles((prev) => [...prev, ...acceptedFiles]);
  }, [files, onChange]);

  const removeFile = (index: number) => {
    onChange(files.filter((_, i) => i !== index));
  };

  const updateFileName = (index: number, name: string) => {
    onChange(files.map((f, i) => (i === index ? { ...f, name } : f)));
  };

  const updateFileType = (index: number, type: string) => {
    onChange(files.map((f, i) => (i === index ? { ...f, type } : f)));
  };

  const clearFiles = () => {
    onChange([]);
    setLocalFiles([]);
  };

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'application/vnd.ms-excel': ['.xls'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'text/csv': ['.csv'],
      'text/plain': ['.txt'],
    },
    maxSize: 500 * 1024 * 1024,
  });

  const formatBytes = (bytes: number, decimals = 2) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
  };

  return (
    <div className="w-full space-y-4">
      <Label>上传文件</Label>

      <Card
        className={`cursor-pointer transition-colors border-2 border-dashed
          ${isDragActive ? 'border-primary bg-muted/50' : 'border-muted'}
          ${isDragReject ? 'border-red-500 bg-red-50' : ''}
        `}
        {...getRootProps()}
      >
        <CardContent className="flex flex-col items-center justify-center py-10">
          <input {...getInputProps()} />

          <div className="flex flex-col items-center justify-center gap-2">
            <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center">
              <UploadCloud className="h-6 w-6 text-muted-foreground" />
            </div>

            <div className="text-center">
              {isDragReject ? (
                <p className="text-sm text-red-500 font-medium">不支持的文件类型</p>
              ) : isDragActive ? (
                <p className="text-sm font-medium text-primary">释放文件以上传...</p>
              ) : (
                <>
                  <p className="text-sm font-medium text-foreground">点击或拖拽文件到此处上传</p>
                  <p className="text-xs text-muted-foreground mt-1">支持 PDF, DOC, DOCX, XLS, XLSX, CSV, TXT (最大 500MB)</p>
                </>
              )}
            </div>

            <Button type="button" variant="outline" size="sm" className="mt-2">
              选择文件
            </Button>
          </div>
        </CardContent>
      </Card>

      {files.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label>已选文件 ({files.length})</Label>
            <Button variant="ghost" size="sm" onClick={clearFiles} className="h-7 text-xs">
              清空
            </Button>
          </div>
          <div className="space-y-2">
            {files.map((file, index) => (
              <div key={index} className="flex items-center gap-2 p-2 rounded border bg-muted/30">
                <Input
                  placeholder="文件名"
                  value={file.name}
                  onChange={(e) => updateFileName(index, e.target.value)}
                  className="flex-1"
                />
                <Select
                  value={file.type}
                  onValueChange={(value) => updateFileType(index, value)}
                >
                  <SelectTrigger className="w-28">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {FILE_TYPE_OPTIONS.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <div className="text-xs text-muted-foreground w-20 shrink-0 text-right">
                  {formatBytes(file.size)}
                </div>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  onClick={() => removeFile(index)}
                >
                  <X className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
