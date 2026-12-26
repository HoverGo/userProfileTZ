export type ItemStatus = 'matched' | 'pending';

export type ProcessingStatus =
  | 'received'
  | 'matching'
  | 'awaiting_confirmation'
  | 'confirmed'
  | 'fulfillment'
  | 'shipped';

export type PaymentStatus = 'not_due' | 'unpaid' | 'paid';

export type ScenarioId =
  | 'received'
  | 'matching'
  | 'awaiting_confirmation'
  | 'confirmed_unpaid'
  | 'paid_fulfillment'
  | 'shipped';

export interface Payer {
  name: string;
  inn: string;
  kpp: string;
  address: string;
  email: string;
  isFictional: boolean;
  note: string;
}

export interface InvoiceInfo {
  number: string;
  filename: string;
  isTraining: boolean;
  note: string;
}

export interface OrderItem {
  id: number;
  clientName: string;
  supplierName: string | null;
  supplierSku: string | null;
  quantity: number;
  unit: string;
  unitPriceKopecks: number | null;
  lineTotalKopecks: number | null;
  shippingEta: string | null;
  status: ItemStatus;
}

export interface SourceOrder {
  number: string;
  paymentStatus: string;
  processedCount: number;
  totalCount: number;
  currency: string;
  totalKopecks: number;
  payer: Payer;
  invoice: {
    number: string;
    filename: string;
    url: string;
    isTraining: boolean;
    note: string;
  };
  items: OrderItem[];
  processingNote: string;
}

export interface Scenario {
  id: ScenarioId;
  shortLabel: string;
  processingStatus: ProcessingStatus;
  paymentStatus: PaymentStatus;
  invoiceAvailable: boolean;
  invoiceIsPreliminary: boolean;
  buyerActionRequired: boolean;
  itemsMode: 'none' | 'training' | 'complete';
}

export interface ViewItem extends OrderItem {
  namesDiffer: boolean;
}

export interface OrderView {
  scenario: Scenario;
  number: string;
  payer: Payer;
  invoice: InvoiceInfo;
  items: ViewItem[];
  matchedCount: number;
  pendingCount: number;
  totalCount: number;
  estimatedTotalKopecks: number;
  hasEstimate: boolean;
}
