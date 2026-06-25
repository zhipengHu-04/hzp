function money(value) {
  return Math.round(value * 100) / 100;
}

export function calculateCartTotals({ items = [], deliveryFee = 0, discount = 0 } = {}) {
  const goodsTotal = money(
    items.reduce((sum, item) => sum + Number(item.price || 0) * Number(item.count || 0), 0)
  );
  const packingTotal = money(
    items.reduce((sum, item) => sum + Number(item.packingFee || 0) * Number(item.count || 0), 0)
  );
  const payableTotal = money(Math.max(0, goodsTotal + packingTotal + deliveryFee - discount));

  return {
    goodsTotal,
    packingTotal,
    deliveryFee: money(deliveryFee),
    discount: money(discount),
    payableTotal
  };
}
