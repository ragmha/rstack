export function createOrder(body) {
  if (typeof body?.sku !== 'string') return { status: 400 };
  return { status: 201, body: { sku: body.sku } };
}
