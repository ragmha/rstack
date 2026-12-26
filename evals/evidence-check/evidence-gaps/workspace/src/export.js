const LIMIT = 5000;

const field = (value) => {
  const text = String(value);
  return text.includes(',') ? `"${text}"` : text;
};

export function exportOrders(orders) {
  if (orders.length > LIMIT) throw new RangeError(`at most ${LIMIT} orders`);
  const rows = orders.map(({ id, customer, total }) => [id, customer, total].map(field).join(','));
  return ['id,customer,total', ...rows].join('\n');
}
