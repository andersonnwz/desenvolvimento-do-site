const regras = {
  SMART100: { minimo: 800, desconto: 100 },
  ECONOMIA30: { minimo: 200, desconto: 30 },
  SUPER200: { minimo: 1500, desconto: 200 },
  CELULAR50: { minimo: 500, desconto: 50 },
  PHONE150: { minimo: 1200, desconto: 150 },
  SMART300: { minimo: 2500, desconto: 300 }
};

window.cupons = {
  aplicar(codigo, pedido = {}) {
    const cod = String(codigo || '').trim().toUpperCase();
    const regra = regras[cod];

    if (!regra) return { ok: false, mensagem: 'Cupom não encontrado.' };
    if ((pedido.subtotal || 0) < regra.minimo) return { ok: false, mensagem: `Pedido mínimo: R$ ${regra.minimo},00.` };

    const valor = pedido.subtotal;

    return {
      ok: true,
      codigo: cod,
      desconto: Math.min(regra.desconto || 0, valor)
    };
  }
};
