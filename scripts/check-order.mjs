import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const order = JSON.parse(readFileSync(join(root, 'src/data/order.json'), 'utf8'));

const matched = order.items.filter((item) => item.status === 'matched');
const pending = order.items.filter((item) => item.status === 'pending');
const sum = matched.reduce((acc, item) => {
  const expected = item.quantity * item.unitPriceKopecks;
  if (item.lineTotalKopecks !== expected) {
    throw new Error(`Позиция ${item.id}: сумма строки не равна количество × цена`);
  }
  return acc + item.lineTotalKopecks;
}, 0);

if (order.items.length !== 10) throw new Error('Ожидалось 10 позиций');
if (matched.length !== 9) throw new Error('Ожидалось 9 подобранных позиций');
if (pending.length !== 1) throw new Error('Ожидалась 1 позиция в ожидании подбора');
if (sum !== 13178600) throw new Error(`Итог ${sum} коп., ожидалось 13178600`);
if (order.totalKopecks !== 13178600) throw new Error('totalKopecks не совпадает с суммой позиций');
if (pending[0].unitPriceKopecks !== null || pending[0].lineTotalKopecks !== null) {
  throw new Error('У необработанной позиции не должно быть цены');
}

console.log('OK: 9 подобранных позиций, итог 131 786 ₽, позиция 10 без цены');
