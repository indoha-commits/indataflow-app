import React from "react";
import { CreditCard, Download } from "lucide-react";
import { Button } from "../components/ui/button";
import { StatusPill } from "../components/StatusPill";

interface Invoice {
  id: string;
  invoiceNumber: string;
  date: string;
  amount: string;
  status: "Paid" | "Failed" | "Refunded";
}

const mockInvoices: Invoice[] = [
  {
    id: "1",
    invoiceNumber: "INV-2025-001",
    date: "Nov 1, 2025",
    amount: "$99.00",
    status: "Paid",
  },
  {
    id: "2",
    invoiceNumber: "INV-2024-012",
    date: "Oct 1, 2024",
    amount: "$99.00",
    status: "Paid",
  },
  {
    id: "3",
    invoiceNumber: "INV-2024-011",
    date: "Sep 1, 2024",
    amount: "$99.00",
    status: "Paid",
  },
  {
    id: "4",
    invoiceNumber: "INV-2024-010",
    date: "Aug 1, 2024",
    amount: "$99.00",
    status: "Failed",
  },
];

export function BillingPage() {
  const getStatusVariant = (status: Invoice["status"]) => {
    switch (status) {
      case "Paid":
        return "success";
      case "Failed":
        return "error";
      case "Refunded":
        return "warning";
      default:
        return "info";
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-8 space-y-8">
      {/* Current Plan Card */}
      <div className="bg-[#0A0D3B]/70 rounded-3xl p-8 border border-slate-800/50 shadow-2xl backdrop-blur-sm">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-white mb-2">Current Plan</h2>
            <p className="text-slate-400">Manage your subscription and billing</p>
          </div>
          <StatusPill status="Active" variant="success" />
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-6">
          <div>
            <p className="text-slate-400 text-sm mb-1">Plan Name</p>
            <p className="text-white">Professional</p>
          </div>
          <div>
            <p className="text-slate-400 text-sm mb-1">Price</p>
            <p className="text-white">$99.00 / month</p>
          </div>
          <div>
            <p className="text-slate-400 text-sm mb-1">Next Renewal</p>
            <p className="text-white">Dec 1, 2025</p>
          </div>
        </div>

        <Button className="bg-gradient-to-r from-[#2C3BFF] to-[#4BE0C1] text-white px-6 py-3 rounded-2xl hover:shadow-lg hover:shadow-[#4BE0C1]/20 transition-all">
          Manage Billing
        </Button>
      </div>

      {/* Invoice History */}
      <div className="bg-[#0A0D3B]/70 rounded-3xl p-8 border border-slate-800/50 shadow-2xl backdrop-blur-sm">
        <div className="mb-6">
          <h2 className="text-white mb-2">Invoice History</h2>
          <p className="text-slate-400">View and download your past invoices</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-800/50">
                <th className="text-left py-4 px-4 text-slate-400 tracking-wide">
                  Invoice #
                </th>
                <th className="text-left py-4 px-4 text-slate-400 tracking-wide">
                  Date
                </th>
                <th className="text-left py-4 px-4 text-slate-400 tracking-wide">
                  Amount
                </th>
                <th className="text-left py-4 px-4 text-slate-400 tracking-wide">
                  Status
                </th>
                <th className="text-left py-4 px-4 text-slate-400 tracking-wide">
                  Download
                </th>
              </tr>
            </thead>
            <tbody>
              {mockInvoices.map((invoice) => (
                <tr
                  key={invoice.id}
                  className="border-b border-slate-800/30 hover:bg-white/5 transition-colors"
                >
                  <td className="py-4 px-4">
                    <span className="text-white">{invoice.invoiceNumber}</span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-slate-400">{invoice.date}</span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-white">{invoice.amount}</span>
                  </td>
                  <td className="py-4 px-4">
                    <StatusPill
                      status={invoice.status}
                      variant={getStatusVariant(invoice.status)}
                    />
                  </td>
                  <td className="py-4 px-4">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-slate-400 hover:text-[#4BE0C1] hover:bg-[#4BE0C1]/10 rounded-xl transition-all"
                    >
                      <Download className="w-4 h-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Payment Method */}
      <div className="bg-[#0A0D3B]/70 rounded-3xl p-8 border border-slate-800/50 shadow-2xl backdrop-blur-sm">
        <div className="mb-6">
          <h2 className="text-white mb-2">Payment Method</h2>
          <p className="text-slate-400">Your default payment method</p>
        </div>

        <div className="flex items-center justify-between p-6 bg-white/5 rounded-2xl border border-slate-800/30">
          <div className="flex items-center gap-4">
            <div className="w-14 h-10 rounded-xl bg-gradient-to-br from-[#4BE0C1] to-[#2C3BFF] flex items-center justify-center">
              <CreditCard className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-white">Visa ending in 4242</p>
              <p className="text-slate-400 text-sm">Expires 12/2026</p>
            </div>
          </div>
          <Button
            variant="outline"
            className="border-slate-700 text-slate-300 hover:text-white hover:border-[#4BE0C1] hover:bg-[#4BE0C1]/10 rounded-2xl transition-all"
          >
            Update Payment Method
          </Button>
        </div>
      </div>
    </div>
  );
}
