import orderJson from './order.json';
import { namesDiffer } from '../lib/format';
import type {
  OrderItem,
  OrderView,
  ProcessingStatus,
  Scenario,
  ScenarioId,
  SourceOrder,
  ViewItem,
} from '../types';

export const sourceOrder = orderJson as SourceOrder;

export const PROCESSING_STEPS: {
  id: ProcessingStatus;
  title: string;
  detail: string;
}[] = [
  {
    id: 'received',
    title: 'Заявка принята',
    detail: 'Компания получила ваш список товаров и поставила заявку в работу.',
  },
  {
    id: 'matching',
    title: 'Подбираем товары',
    detail: 'Менеджер ищет подходящие позиции у поставщиков и считает стоимость.',
  },
  {
    id: 'awaiting_confirmation',
    title: 'Ждём вашего подтверждения',
    detail: 'Все позиции подобраны. Проверьте предложение и подтвердите состав заказа.',
  },
  {
    id: 'confirmed',
    title: 'Предложение подтверждено',
    detail: 'Состав заказа согласован. Можно переходить к оплате по счёту.',
  },
  {
    id: 'fulfillment',
    title: 'Готовим отгрузку',
    detail: 'После оплаты комплектуем товары и готовим документы на отгрузку.',
  },
  {
    id: 'shipped',
    title: 'Заказ отгружен',
    detail: 'Товары переданы в доставку или готовы к получению.',
  },
];

export const PAYMENT_STEPS = [
  {
    id: 'not_due' as const,
    title: 'Счёт ещё не выставлен',
    detail: 'Пока нет оценённых позиций, оплата не начинается.',
  },
  {
    id: 'unpaid' as const,
    title: 'Не оплачено',
    detail: 'Счёт уже есть. Оплата — отдельный процесс и не заменяет подтверждение состава заказа.',
  },
  {
    id: 'paid' as const,
    title: 'Оплачено',
    detail: 'Оплата получена. Дальше компания готовит отгрузку.',
  },
];

export const SCENARIOS: Scenario[] = [
  {
    id: 'received',
    shortLabel: 'Принята',
    processingStatus: 'received',
    paymentStatus: 'not_due',
    invoiceAvailable: false,
    invoiceIsPreliminary: false,
    buyerActionRequired: false,
    itemsMode: 'none',
  },
  {
    id: 'matching',
    shortLabel: 'Идёт подбор',
    processingStatus: 'matching',
    paymentStatus: 'unpaid',
    invoiceAvailable: true,
    invoiceIsPreliminary: true,
    buyerActionRequired: false,
    itemsMode: 'training',
  },
  {
    id: 'awaiting_confirmation',
    shortLabel: 'Нужно подтвердить',
    processingStatus: 'awaiting_confirmation',
    paymentStatus: 'unpaid',
    invoiceAvailable: true,
    invoiceIsPreliminary: false,
    buyerActionRequired: true,
    itemsMode: 'complete',
  },
  {
    id: 'confirmed_unpaid',
    shortLabel: 'Ждёт оплаты',
    processingStatus: 'confirmed',
    paymentStatus: 'unpaid',
    invoiceAvailable: true,
    invoiceIsPreliminary: false,
    buyerActionRequired: true,
    itemsMode: 'complete',
  },
  {
    id: 'paid_fulfillment',
    shortLabel: 'Готовим отгрузку',
    processingStatus: 'fulfillment',
    paymentStatus: 'paid',
    invoiceAvailable: true,
    invoiceIsPreliminary: false,
    buyerActionRequired: false,
    itemsMode: 'complete',
  },
  {
    id: 'shipped',
    shortLabel: 'Отгружено',
    processingStatus: 'shipped',
    paymentStatus: 'paid',
    invoiceAvailable: true,
    invoiceIsPreliminary: false,
    buyerActionRequired: false,
    itemsMode: 'complete',
  },
];

export const DEFAULT_SCENARIO: ScenarioId = 'matching';

const COMPLETED_PENDING_ITEM: OrderItem = {
  id: 10,
  clientName: 'Тройник DN160/110 45°',
  supplierName: 'Тройник ПВХ переходной для наружной канализации DN160/110, 45°',
  supplierSku: 'DEMO-010',
  quantity: 4,
  unit: 'шт.',
  unitPriceKopecks: 124000,
  lineTotalKopecks: 496000,
  shippingEta: '5-7 рабочих дней после оплаты',
  status: 'matched',
};

function unmatchedItem(item: OrderItem): OrderItem {
  return {
    ...item,
    supplierName: null,
    supplierSku: null,
    unitPriceKopecks: null,
    lineTotalKopecks: null,
    shippingEta: null,
    status: 'pending',
  };
}

function itemsForMode(mode: Scenario['itemsMode']): OrderItem[] {
  if (mode === 'none') {
    return sourceOrder.items.map(unmatchedItem);
  }
  if (mode === 'complete') {
    return sourceOrder.items.map((item) => (item.id === 10 ? COMPLETED_PENDING_ITEM : item));
  }
  return sourceOrder.items;
}

function toViewItem(item: OrderItem): ViewItem {
  return {
    ...item,
    namesDiffer: namesDiffer(item.clientName, item.supplierName),
  };
}

export function isScenarioId(value: string | null): value is ScenarioId {
  return SCENARIOS.some((scenario) => scenario.id === value);
}

export function getScenario(id: ScenarioId): Scenario {
  const scenario = SCENARIOS.find((item) => item.id === id);
  if (!scenario) {
    throw new Error(`Неизвестный сценарий: ${id}`);
  }
  return scenario;
}

export function buildOrderView(scenarioId: ScenarioId): OrderView {
  const scenario = getScenario(scenarioId);
  const items = itemsForMode(scenario.itemsMode).map(toViewItem);
  const matched = items.filter((item) => item.status === 'matched');
  const estimatedTotalKopecks = matched.reduce((sum, item) => sum + (item.lineTotalKopecks ?? 0), 0);

  return {
    scenario,
    number: sourceOrder.number,
    payer: sourceOrder.payer,
    invoice: {
      number: sourceOrder.invoice.number,
      filename: sourceOrder.invoice.filename,
      isTraining: sourceOrder.invoice.isTraining,
      note: sourceOrder.invoice.note,
    },
    items,
    matchedCount: matched.length,
    pendingCount: items.length - matched.length,
    totalCount: items.length,
    estimatedTotalKopecks,
    hasEstimate: matched.length > 0,
  };
}

export function processingIndex(status: ProcessingStatus): number {
  return PROCESSING_STEPS.findIndex((step) => step.id === status);
}

export function paymentIndex(status: OrderView['scenario']['paymentStatus']): number {
  return PAYMENT_STEPS.findIndex((step) => step.id === status);
}
