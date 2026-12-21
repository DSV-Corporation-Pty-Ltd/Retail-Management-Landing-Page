/*
 * The screens that drift across the home page.
 *
 * Each one is a real screenshot of the running app, set in a coloured panel with
 * its name on it — the screen alone, floating, read as a stray window; in a frame
 * with a label it reads as a piece of the product.
 *
 * Three rows, each a different part of the business, each at its own speed, so
 * the rows never line up into a block and the wall keeps looking alive.
 */
const TONE = [
  'navy', 'green', 'ink', 'clay', 'indigo', 'teal',
  'plum', 'moss', 'rose', 'slate', 'amber', 'cyan',
]

function row(speed, shots) {
  const cards = []
  for (let i = 0; i < shots.length; i++) {
    cards.push({
      shot: shots[i][0],
      title: shots[i][1],
      alt: shots[i][2],
      tone: TONE[(i * 5 + speed) % TONE.length],
    })
  }
  return { speed: speed, cards: cards }
}

export const WALL_ROWS = [
  row(20, [
    ['dashboard.webp', 'Your day at a glance', 'Takings today, this month and this year'],
    ['pos.webp', 'Billing counter', 'The counter with items on the bill'],
    ['profit-loss.webp', 'Profit and loss', 'The profit and loss statement'],
    ['products.webp', 'Products', 'Products with photos, prices and tax rates'],
    ['reports.webp', 'Reports', 'Sales reports, day by day'],
    ['invoices.webp', 'GST invoices', 'Invoices and credit notes'],
    ['customers.webp', 'Customers', 'Customers and what they owe'],
    ['inventory.webp', 'Live stock', 'Stock in every shop'],
  ]),
  row(15, [
    ['purchase-orders.webp', 'Purchase orders', 'Orders to suppliers'],
    ['suppliers.webp', 'Suppliers', 'The suppliers you buy from'],
    ['transfers.webp', 'Transfers', 'Stock moving between shops'],
    ['roles.webp', 'Roles and access', 'Roles and the permissions each one has'],
    ['promotions.webp', 'Offers', 'Offers the counter applies on its own'],
    ['online-orders.webp', 'Online orders', 'Orders placed on the web store'],
    ['shifts.webp', 'Counter shifts', 'Shifts and the cash counted'],
    ['gift-cards.webp', 'Gift cards', 'Gift cards sold and spent'],
  ]),
  row(26, [
    ['dashboard-arabic.webp', 'Arabic, right to left', 'The dashboard in Arabic'],
    ['appearance.webp', 'Fifteen languages', 'Languages and styles'],
    ['dashboard-dark.webp', 'Dark, if you like', 'The dashboard in dark'],
    ['accounting.webp', 'Chart of accounts', 'Accounts and opening balances'],
    ['tax-settings.webp', 'GST setup', 'Tax settings'],
    ['serials.webp', 'Serial numbers', 'Serials and warranty'],
    ['price-lists.webp', 'Price lists', 'Wholesale and member prices'],
    ['reports-dark.webp', 'Reports in dark', 'Reports in the dark theme'],
  ]),
]
