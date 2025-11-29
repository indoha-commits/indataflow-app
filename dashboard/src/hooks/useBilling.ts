/**
 * Billing Hooks
 */

import { useQuery } from '@tanstack/react-query';
import { billingApi, Invoice, CurrentPlan, PaymentMethod } from '../lib/api/billing';

/**
 * Get invoice history
 */
export function useInvoiceHistory(page: number = 1, limit: number = 20) {
  return useQuery({
    queryKey: ['billing', 'invoices', page, limit],
    queryFn: () => billingApi.getInvoiceHistory(page, limit),
  });
}

/**
 * Get invoice by ID
 */
export function useInvoice(invoiceId: string) {
  return useQuery({
    queryKey: ['billing', 'invoice', invoiceId],
    queryFn: () => billingApi.getInvoice(invoiceId),
    enabled: !!invoiceId,
  });
}

/**
 * Get current plan
 */
export function useCurrentPlan() {
  return useQuery({
    queryKey: ['billing', 'current-plan'],
    queryFn: () => billingApi.getCurrentPlan(),
  });
}

/**
 * Get payment method
 */
export function usePaymentMethod() {
  return useQuery({
    queryKey: ['billing', 'payment-method'],
    queryFn: () => billingApi.getPaymentMethod(),
  });
}

