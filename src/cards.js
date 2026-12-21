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
    ['dashboard.jpg', 'Your day at a glance', 'Takings today, this month and this year'],
    ['pos.jpg', 'Billing counter', 'The counter with items on the bill'],
    ['profit-loss.jpg', 'Profit and loss', 'The profit and loss statement'],
    ['products.jpg', 'Products', 'Products with photos, prices and tax rates'],
    ['reports.jpg', 'Reports', 'Sales reports, day by day'],
    ['invoices.jpg', 'GST invoices', 'Invoices and credit notes'],
    ['customers.jpg', 'Customers', 'Customers and what they owe'],
    ['inventory.jpg', 'Live stock', 'Stock in every shop'],
  ]),
  row(15, [
    ['purchase-orders.jpg', 'Purchase orders', 'Orders to suppliers'],
    ['suppliers.jpg', 'Suppliers', 'The suppliers you buy from'],
    ['transfers.jpg', 'Transfers', 'Stock moving between shops'],
    ['roles.jpg', 'Roles and access', 'Roles and the permissions each one has'],
    ['promotions.jpg', 'Offers', 'Offers the counter applies on its own'],
    ['online-orders.jpg', 'Online orders', 'Orders placed on the web store'],
    ['shifts.jpg', 'Counter shifts', 'Shifts and the cash counted'],
    ['gift-cards.jpg', 'Gift cards', 'Gift cards sold and spent'],
  ]),
  row(26, [
    ['dashboard-arabic.jpg', 'Arabic, right to left', 'The dashboard in Arabic'],
    ['appearance.jpg', 'Fifteen languages', 'Languages and styles'],
    ['dashboard-dark.jpg', 'Dark, if you like', 'The dashboard in dark'],
    ['accounting.jpg', 'Chart of accounts', 'Accounts and opening balances'],
    ['tax-settings.jpg', 'GST setup', 'Tax settings'],
    ['serials.jpg', 'Serial numbers', 'Serials and warranty'],
    ['price-lists.jpg', 'Price lists', 'Wholesale and member prices'],
    ['reports-dark.jpg', 'Reports in dark', 'Reports in the dark theme'],
  ]),
]
