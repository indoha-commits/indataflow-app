/**
 * Billing API endpoints
 */

import apiClient, { extractData } from '../api-client';

export interface Invoice {
  id: string;
  invoice_number: string;
  order_id: string;
  customer_email: string;
  service_name: string;
  total: number;
  currency: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface PaymentMethod {
  last4?: string;
  expiry_month?: number;
  expiry_year?: number;
  brand?: string;
}

export interface CurrentPlan {
  plan_name: string;
  status: string;
  billing_cycle: string;
  next_billing_date?: string;
}

export const billingApi = {
  /**
   * Get invoice history
   */
  async getInvoiceHistory(page: number = 1, limit: number = 20) {
    const response = await apiClient.get<{
      success: boolean;
      data: {
        invoices: Invoice[];
        pagination: {
          page: number;
          limit: number;
          total: number;
          total_pages: number;
        };
      };
    }>(`/billing/history?page=${page}&limit=${limit}`);
    
    return extractData(response);
  },

  /**
   * Get invoice by ID
   */
  async getInvoice(invoiceId: string): Promise<Invoice> {
    const response = await apiClient.get<{
      success: boolean;
      data: Invoice;
    }>(`/billing/invoice/${invoiceId}`);
    
    return extractData(response);
  },

  /**
   * Download invoice PDF
   */
  async downloadInvoice(invoiceId: string): Promise<Blob> {
    const response = await apiClient.get(`/billing/invoice/${invoiceId}/download`, {
      responseType: 'blob',
    });
    
    return response.data;
  },

  /**
   * Get current plan
   */
  async getCurrentPlan(): Promise<CurrentPlan> {
    const response = await apiClient.get<{
      success: boolean;
      data: CurrentPlan;
    }>('/billing/current-plan');
    
    return extractData(response);
  },

  /**
   * Get payment method
   */
  async getPaymentMethod(): Promise<PaymentMethod> {
    const response = await apiClient.get<{
      success: boolean;
      data: PaymentMethod;
    }>('/billing/payment-method');
    
    return extractData(response);
  },
};

