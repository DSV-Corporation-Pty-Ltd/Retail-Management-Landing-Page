/*
 * One page per part of the business. The header menu is built from this list, so a page
 * and its menu entry can never drift apart.
 *
 * `shot` is used sparingly and on purpose. A screenshot earns its place only when it
 * still reads at a glance — big figures, a chart, a colourful grid. Dense tables shrink
 * into grey noise, so those parts of the app are described in words instead.
 */

export const FEATURES = [
  {
    slug: 'billing',
    menu: 'Billing',
    eyebrow: 'At the counter',
    title: 'Billing that keeps up with the queue',
    blurb:
      'Scan or tap, hold a bill while a customer fetches one more thing, split the payment, print or send the receipt. It keeps billing when the internet drops and catches up by itself.',
    shot: {
      src: 'pos.webp',
      alt: 'The billing counter with items on the bill and the total',
      caption: 'The counter screen: products on the left, the bill on the right, collect at the bottom.',
    },
    points: [
      {
        title: 'Barcode or search',
        text: 'Plug in any USB scanner and it works — nothing to set up. No scanner? Type two letters of the name.',
      },
      {
        title: 'Hold and resume',
        text: 'Park a bill, serve the next customer, pick the first one back up at any counter in the shop.',
      },
      {
        title: 'Every way they pay',
        text: 'Cash with change worked out, UPI, card, gift card, store credit and loyalty points — split across as many as you like.',
      },
      {
        title: 'Keeps selling offline',
        text: 'Bills made while the line is down are held on that computer and sent the moment it returns. Nothing is lost and the queue never stops.',
      },
      {
        title: 'Receipts their way',
        text: 'Print it, email it, or send it on WhatsApp or SMS — with your logo, your footer line, and in the language the customer reads.',
      },
      {
        title: 'Shifts that add up',
        text: 'Who had which counter, what the drawer should hold, and what it actually held when they closed.',
      },
    ],
    next: 'stock',
  },
  {
    slug: 'stock',
    menu: 'Stock',
    eyebrow: 'Stock and buying',
    title: 'Stock that matches the shelf',
    blurb:
      'Live quantities in every shop and warehouse, goods moving between them, counts that correct the books, and the whole purchase side from the order to the supplier payment.',
    shot: {
      src: 'products.webp',
      alt: 'The products screen showing items with photos, prices and tax rates',
      caption: 'Products with photos, variants, barcodes, HSN codes and the price each shop sells at.',
    },
    points: [
      {
        title: 'Every shop, live',
        text: 'A sale takes stock off the shelf it came from. Open the product and see where the rest of it is.',
      },
      {
        title: 'Batches and expiry',
        text: 'Track a batch by its number and date, sell the oldest first automatically, and see what is about to go off.',
      },
      {
        title: 'Serial numbers',
        text: 'Find a phone by its IMEI, see which bill it went out on, and tell a customer on the spot whether it is still in warranty.',
      },
      {
        title: 'Purchase orders',
        text: 'Raise an order, receive it part by part, and match the supplier bill against what actually arrived — not what was promised.',
      },
      {
        title: 'Transfers between shops',
        text: 'Send goods, receive them at the other end, and see what is still on the road.',
      },
      {
        title: 'Counts that correct',
        text: 'Count by shop or by aisle, see every difference before you approve it, and fix the stock in one step.',
      },
    ],
    next: 'accounting',
  },
  {
    slug: 'accounting',
    menu: 'Accounting',
    eyebrow: 'Money and books',
    title: 'Books that write themselves',
    blurb:
      'Every sale, purchase, expense and payment posts itself into real double-entry accounts. No month-end scramble, and no spreadsheet handed to an accountant who then asks what a line was.',
    shot: {
      src: 'profit-loss.webp',
      alt: 'The profit and loss statement showing income, cost of goods sold and net profit',
      caption: 'Profit & loss, with the arithmetic shown rather than asserted.',
    },
    points: [
      {
        title: 'Posted as you work',
        text: 'You never open a ledger. Billing a customer, paying a supplier and recording an expense each write their own entries.',
      },
      {
        title: 'The three statements',
        text: 'Trial balance, profit & loss and balance sheet, correct to the minute and exportable for your accountant.',
      },
      {
        title: 'Opening balances once',
        text: 'Pick the day your books start and enter what you held. The capital is worked out for you, so they balance from day one.',
      },
      {
        title: 'Dues both ways',
        text: 'What customers owe you and what you owe suppliers, by age, with reminders you can send on WhatsApp or SMS.',
      },
      {
        title: 'Cash and bank',
        text: 'Takings by payment method, money in and out, and what each counter banked.',
      },
      {
        title: 'Export anywhere',
        text: 'Every statement and ledger downloads as a spreadsheet your accountant already knows how to read.',
      },
    ],
    next: 'customers',
  },
  {
    slug: 'customers',
    menu: 'Customers',
    eyebrow: 'Selling more',
    title: 'Reasons for regulars to come back',
    blurb:
      'Loyalty points, gift cards, store credit, wholesale and member prices, offers the counter applies on its own, and a web store your customers can order from and collect at the shop.',
    points: [
      {
        title: 'Loyalty worth having',
        text: 'Points earned on every bill and spent at the counter like cash, at a rate you set.',
      },
      {
        title: 'Gift cards, properly accounted',
        text: 'Sold as a liability, spent at the counter, and taken off the books correctly — not treated as income on day one.',
      },
      {
        title: 'Store credit on returns',
        text: 'Give credit instead of cash on a return, and it waits on the customer\u2019s record for next time.',
      },
      {
        title: 'Wholesale and member prices',
        text: 'A second and third price list, applied automatically to the customers who should get them.',
      },
      {
        title: 'Offers the counter knows',
        text: 'Percentage off, buy-one-get-one, coupons and happy hours, aimed at the shops and dates you choose.',
      },
      {
        title: 'Your own web store',
        text: 'Customers order and pay online and collect at the shop; the order lands in the same counter queue as everyone else.',
      },
    ],
    next: 'team',
  },
  {
    slug: 'team',
    menu: 'Your team',
    eyebrow: 'People and access',
    title: 'Everyone sees exactly their own shop',
    blurb:
      'Design your own roles, down to which shops a person works at and whether they may see anyone else\u2019s records. The server decides every single time — hiding a button is not security, and we do not pretend it is.',
    shot: {
      src: 'roles.webp',
      alt: 'The roles screen listing roles with how many of 82 permissions each one has',
      caption: 'Ready-made roles you can copy, and 82 permissions to tick as you like.',
    },
    points: [
      {
        title: 'Roles you design',
        text: 'Start from Cashier, Store Manager, Accountant or Warehouse Staff, then change exactly what that role may do.',
      },
      {
        title: 'Shop by shop',
        text: 'Set a person to the shops they work at. The other shops\u2019 stock, bills and reports are not hidden from them — they are simply not returned.',
      },
      {
        title: 'Only their own records',
        text: 'Narrow a role further so a salesperson sees the orders they raised and nobody else\u2019s, on the list and on the detail page alike.',
      },
      {
        title: 'PIN at the counter',
        text: 'Lock a till behind a short PIN, with lockout after repeated wrong tries kept in the database, not in a browser.',
      },
      {
        title: 'Manager approvals',
        text: 'Discounts above a limit, voids and refunds can each need a manager, approved once and not reusable.',
      },
      {
        title: 'Everything recorded',
        text: 'Every sensitive change is logged with what it looked like before and after, and who did it.',
      },
    ],
    next: 'reports',
  },
  {
    slug: 'reports',
    menu: 'Reports',
    eyebrow: 'Knowing where you stand',
    title: 'Answers, not spreadsheets',
    blurb:
      'A live dashboard for every shop, and reports that already know the question: what sold, what is stuck on the shelf, who owes you, what each person sold, and where the money went.',
    shot: {
      src: 'reports.webp',
      alt: 'The reports screen showing net sales, average bill, tax and sales day by day',
      caption: 'Net sales, average bill, tax collected — and which days carried the month.',
    },
    points: [
      {
        title: 'The morning glance',
        text: 'Today, this month and this year, hour by hour, for one shop or all of them at once.',
      },
      {
        title: 'What sold',
        text: 'By day, by product, by category and by person — with the quantity and what it actually earned.',
      },
      {
        title: 'What is not selling',
        text: 'Stock value, slow movers and dead stock, so money is not sitting on a shelf.',
      },
      {
        title: 'Who owes whom',
        text: 'Customer dues and supplier dues by age, so you chase the right ones first.',
      },
      {
        title: 'Staff and commission',
        text: 'What each person sold this month and the commission that earned them.',
      },
      {
        title: 'Built from summaries',
        text: 'Reports read day totals, not bill by bill, so they open quickly however many years you have.',
      },
    ],
    next: 'tax',
  },
  {
    slug: 'tax',
    menu: 'Tax',
    eyebrow: 'Tax and compliance',
    title: 'GST that does not need a consultant',
    blurb:
      'GST-ready invoices with HSN codes, the returns worked out from your own bills, e-way bills and e-invoicing wired in — and tax packs for five more countries written and waiting on their launch.',
    points: [
      {
        title: 'Set it up once',
        text: 'Your GSTIN, your state, the rates you sell at, and whether your shelf prices include tax. Every bill follows.',
      },
      {
        title: 'HSN on the product',
        text: 'The code and rate live on the product, so nobody at the counter has to think about tax at all.',
      },
      {
        title: 'CGST, SGST, IGST',
        text: 'Split correctly by where the customer is, on the bill and in the books, without anyone choosing.',
      },
      {
        title: 'Returns from your own bills',
        text: 'GSTR-1 and GSTR-3B figures built from the invoices you raised, ready to check and file.',
      },
      {
        title: 'E-way bills and e-invoicing',
        text: 'Raised alongside the invoice for the consignments that need them, with the IRN and QR code on the printed bill.',
      },
      {
        title: 'Five more countries ready',
        text: 'UAE, Bahrain, Kuwait, Qatar, Malaysia and Singapore tax packs are built, waiting on their launch.',
      },
    ],
    next: 'billing',
  },
]

export function featureBySlug(slug) {
  for (const f of FEATURES) {
    if (f.slug === slug) return f
  }
  return null
}
