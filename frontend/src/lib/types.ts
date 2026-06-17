export interface Document {
  id: string
  filename: string
  status: 'processing' | 'completed' | 'failed'
  uploaded_at: string
  extracted_data?: ExtractedData
}

export interface ExtractedData {
  vendor_name?: string
  invoice_number?: string
  date?: string
  due_date?: string
  total_amount?: number
  tax_amount?: number
  currency?: string
  line_items?: LineItem[]
}

export interface LineItem {
  description: string
  quantity: number
  unit_price: number
  total: number
}

export interface User {
  id: string
  email: string
  name: string
  tier: 'starter' | 'professional' | 'business'
  documents_used: number
  documents_limit: number
}