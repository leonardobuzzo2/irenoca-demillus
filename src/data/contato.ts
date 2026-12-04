export const WHATSAPP_NUMERO = '5511944669394';

export const CONTATO = {
  telefone: '(11) 94466-9394',
  whatsappUrl: `https://wa.me/${WHATSAPP_NUMERO}`,
  tiktokUrl: 'https://vt.tiktok.com/ZSs1TAjRy/',
  email: 'irenocaprontaentrega@gmail.com',
  cnpj: '07.165.085/0001-07',
} as const;

export const linkWhatsApp = (mensagem: string) =>
  `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagem)}`;
