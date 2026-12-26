import type { OrderView } from '../types';

export function statusHeadline(view: OrderView): string {
  switch (view.scenario.processingStatus) {
    case 'received':
      return 'Заявку получили, скоро начнём подбор';
    case 'matching':
      return `Подбираем товары: готово ${view.matchedCount} из ${view.totalCount}`;
    case 'awaiting_confirmation':
      return 'Предложение готово — проверьте и подтвердите';
    case 'confirmed':
      return 'Предложение подтверждено, можно оплачивать счёт';
    case 'fulfillment':
      return 'Оплата получена, готовим отгрузку';
    case 'shipped':
      return 'Заказ отгружен';
  }
}

export function nextStepText(view: OrderView): { title: string; body: string } {
  switch (view.scenario.id) {
    case 'received':
      return {
        title: 'Сейчас от вас ничего не требуется',
        body: 'Менеджер возьмёт заявку в работу и начнёт подбирать товары поставщиков. Цены и сроки появятся по мере подбора.',
      };
    case 'matching':
      return {
        title: 'Сейчас от вас ничего не требуется',
        body: 'Дождитесь подбора последней позиции. Заявка ещё не оплачена, но это не текущее действие: пока состав неполный, итог и счёт могут измениться.',
      };
    case 'awaiting_confirmation':
      return {
        title: 'Нужно ваше действие',
        body: 'Проверьте подобранные товары, количество и сумму. Если всё верно, подтвердите предложение. Оплата остаётся отдельным шагом и понадобится после согласования.',
      };
    case 'confirmed_unpaid':
      return {
        title: 'Нужно ваше действие',
        body: 'Скачайте счёт и оплатите его. Обработка заявки и оплата идут отдельно: заказ согласован, но отгрузка начнётся после поступления оплаты.',
      };
    case 'paid_fulfillment':
      return {
        title: 'Сейчас от вас ничего не требуется',
        body: 'Оплата получена. Компания комплектует заказ. Срок отгрузки указан в карточках товаров.',
      };
    case 'shipped':
      return {
        title: 'Заказ закрыт для этой заявки',
        body: 'Товары отгружены. Счёт остаётся доступен для скачивания как учебный документ.',
      };
  }
}

export function totalCaption(view: OrderView): string {
  if (!view.hasEstimate) {
    return 'Сумма появится, когда менеджер подберёт первые товары. Пока ни одна позиция не оценена.';
  }
  if (view.pendingCount > 0) {
    const pendingWord = view.pendingCount === 1 ? 'позиция ещё без цены' : 'позиции ещё без цены';
    return `Это предварительный итог по ${view.matchedCount} подобранным позициям. ${view.pendingCount} ${pendingWord}, поэтому сумма не окончательная и может измениться. Неподобранный товар не считается бесплатным и не входит в итог.`;
  }
  return `Состав предложения полный: оценены все ${view.totalCount} позиций.`;
}
