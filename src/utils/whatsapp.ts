import type { BakeryOrder } from '../context/StoreOperationsContext'
import { formatRupiah } from '../data/products'

export type WaStage = 'konfirmasi' | 'dikirim'

export function formatWaPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '')
  if (!digits) return ''
  if (digits.startsWith('0')) return `62${digits.slice(1)}`
  if (digits.startsWith('62')) return digits
  return `62${digits}`
}

export function buildOrderWaLink(
  order: BakeryOrder,
  stage: WaStage = 'konfirmasi',
  customCourierNote?: string,
): string {
  const waPhone = formatWaPhone(order.phone)
  if (!waPhone) return '#'

  const itemLines = order.items.map((i) => `- ${i.qty}x ${i.name}`).join('\n')
  const courier = customCourierNote ?? order.courierNote

  let bodyLines: string[] = []

  if (stage === 'konfirmasi') {
    if (order.paymentStatus === 'Ditolak') {
      bodyLines = [
        `Halo Kak *${order.customerName}*! 👋`,
        `Terkait pesanan *${order.id}* di *Cherish 21 Bakery*:`,
        '',
        `Mohon maaf, bukti pembayaran belum sesuai. Silakan kirim ulang bukti transfer/QRIS ya Kak agar bisa segera kami proses.`,
      ]
    } else {
      bodyLines = [
        `Halo Kak *${order.customerName}*! 👋`,
        `Pesanan *${order.id}* di *Cherish 21 Bakery* sudah kami *konfirmasi & pembayaran diterima* ✓.`,
        '',
        `Saat ini pesanan Kakak sedang mulai *diproses di dapur* kami ya! 🍞🔥`,
        `Jadwal: ${order.scheduleTime} (${order.fulfillment})`,
      ]
    }
  } else {
    if (order.fulfillment === 'Ambil di Toko') {
      bodyLines = [
        `Halo Kak *${order.customerName}*! 🛍️`,
        `Kabar gembira! Orderan *${order.id}* dari *Cherish 21 Bakery* sudah *siap diambil* di toko Surabaya Timur.`,
        courier ? `Catatan: ${courier}` : '',
      ].filter(Boolean)
    } else {
      bodyLines = [
        `Halo Kak *${order.customerName}*! 🛵`,
        `Orderan *${order.id}* dari *Cherish 21 Bakery* saat ini sudah *dalam perjalanan* menuju lokasi Kakak!`,
        courier ? `Info Kurir: *${courier}*` : '',
        `Mohon ditunggu ya Kak! ❤️`,
      ].filter(Boolean)
    }
  }

  const message = [
    ...bodyLines,
    '',
    `Detail Pesanan:`,
    itemLines,
    `Total: *${formatRupiah(order.total)}*`,
    '',
    `Terima kasih sudah order di Cherish 21 Bakery! ✨`,
  ].join('\n')

  return `https://wa.me/${waPhone}?text=${encodeURIComponent(message)}`
}
