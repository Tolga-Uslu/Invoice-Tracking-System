export interface Invoice {
  id: string;
  createdAt: string;
  customerNo: number;
  description: string;
}

export interface CreateInvoiceDto {
  customerNo: number;
  description: string;
}

export interface UpdateInvoiceDto {
  customerNo?: number;
  description?: string;
}