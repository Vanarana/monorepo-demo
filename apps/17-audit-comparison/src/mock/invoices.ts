export interface InvoiceRecord {
  contractId: string
  phase: string
  invoiceNo: string
  invoiceDate: string
  invoiceAmount: number
  taxRate: string
  voucherNo: string
  voucherAmount: number
  payer: string
}

export const invoices: InvoiceRecord[] = [
  {
    contractId: 'HT-2026-0301',
    phase: '预付款（30%）',
    invoiceNo: '04412026-00091823',
    invoiceDate: '2026-03-04',
    invoiceAmount: 2_595_000,
    taxRate: '13%',
    voucherNo: 'PZ-202603-0231',
    voucherAmount: 2_595_000,
    payer: '杭州云擎科技有限公司',
  },
  {
    contractId: 'HT-2026-0301',
    phase: '验收款（60%）',
    invoiceNo: '04412026-00121902',
    invoiceDate: '2026-05-21',
    invoiceAmount: 5_190_000,
    taxRate: '13%',
    voucherNo: 'PZ-202605-0418',
    voucherAmount: 5_190_000,
    payer: '杭州云擎科技有限公司',
  },
  {
    contractId: 'HT-2026-0188',
    phase: '首付款（40%）',
    invoiceNo: '03102026-00045110',
    invoiceDate: '2026-02-11',
    invoiceAmount: 1_280_000,
    taxRate: '9%',
    voucherNo: 'PZ-202602-0098',
    voucherAmount: 1_280_000,
    payer: '上海博远建筑装饰',
  },
]

export function getInvoicesByContract(contractId: string) {
  return invoices.filter((i) => i.contractId === contractId)
}
