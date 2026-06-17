import { useState, useRef, type ChangeEvent } from 'react'

export default function UploadPage() {
  const [files, setFiles] = useState<File[]>([])
  const [isDragging, setIsDragging] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState<string[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const droppedFiles = Array.from(e.dataTransfer.files)
    setFiles((prev) => [...prev, ...droppedFiles])
  }

  const handleFileSelect = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files)
      setFiles((prev) => [...prev, ...selectedFiles])
    }
  }

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index))
  }

  const handleUpload = async () => {
    if (files.length === 0) return
    setUploading(true)
    setUploadProgress([])

    for (const file of files) {
      setUploadProgress((prev) => [...prev, `Uploading ${file.name}...`])
      try {
        // TODO: connect to backend upload endpoint
        await new Promise((resolve) => setTimeout(resolve, 1500))
        setUploadProgress((prev) => [...prev, `✓ ${file.name} processed`])
      } catch (err) {
        setUploadProgress((prev) => [...prev, `✗ ${file.name} failed`])
      }
    }
    setUploading(false)
    setFiles([])
  }

  const acceptedFormats = '.pdf,.png,.jpg,.jpeg,.tiff,.tif'

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Upload documents</h1>
        <p className="mt-1 text-sm text-gray-600">
          Upload invoices, receipts, purchase orders, and other financial documents.
        </p>
      </div>

      {/* Drop zone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`card mt-6 border-2 border-dashed p-12 text-center transition-colors ${
          isDragging
            ? 'border-brand-500 bg-brand-50'
            : 'border-gray-300 hover:border-gray-400'
        }`}
      >
        <div className="flex flex-col items-center">
          <svg className="mb-4 h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
          </svg>
          <p className="text-base font-medium text-gray-700">
            Drag and drop files here, or{' '}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="font-medium text-brand-600 hover:text-brand-500"
            >
              browse
            </button>
          </p>
          <p className="mt-1 text-sm text-gray-500">PDF, PNG, JPG, TIFF up to 50MB each</p>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept={acceptedFormats}
            onChange={handleFileSelect}
            className="hidden"
          />
        </div>
      </div>

      {/* File list */}
      {files.length > 0 && (
        <div className="card mt-6 p-6">
          <h2 className="mb-4 text-sm font-semibold text-gray-900">
            {files.length} file{files.length > 1 ? 's' : ''} selected
          </h2>
          <ul className="space-y-3">
            {files.map((file, index) => (
              <li key={`${file.name}-${index}`} className="flex items-center justify-between rounded-lg bg-gray-50 px-4 py-3">
                <div className="flex items-center gap-3">
                  <svg className="h-5 w-5 flex-shrink-0 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{file.name}</p>
                    <p className="text-xs text-gray-500">{(file.size / 1024).toFixed(1)} KB</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => removeFile(index)}
                  className="text-gray-400 hover:text-red-500"
                  aria-label={`Remove ${file.name}`}
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={handleUpload}
            disabled={uploading}
            className="btn-primary mt-4 w-full"
          >
            {uploading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="h-5 w-5 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Processing...
              </span>
            ) : (
              `Upload ${files.length} file${files.length > 1 ? 's' : ''}`
            )}
          </button>
        </div>
      )}

      {/* Upload progress */}
      {uploadProgress.length > 0 && (
        <div className="card mt-6 p-6">
          <h2 className="mb-3 text-sm font-semibold text-gray-900">Progress</h2>
          <div className="space-y-2">
            {uploadProgress.map((msg, i) => (
              <div
                key={i}
                className={`text-sm ${
                  msg.startsWith('✓')
                    ? 'text-green-600'
                    : msg.startsWith('✗')
                      ? 'text-red-600'
                      : 'text-gray-600'
                }`}
              >
                {msg}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}