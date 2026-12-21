/*
 * Straight answers to what a shopkeeper actually asks before signing up.
 * Shown on the pricing page, where the question usually comes up.
 */
export const FAQ = [
  {
    q: 'Do I need an accountant to use the books?',
    a: 'No. The accounts are built as you work: a sale, a purchase, an expense or a payment posts itself. You set the opening balances on the day your books start, and after that the trial balance, profit & loss and balance sheet are simply there. Your accountant can export any of them.',
  },
  {
    q: 'What happens when the internet goes down mid-sale?',
    a: 'The counter keeps billing. Bills made while you are offline are held on that computer and sent up the moment the connection returns, so the queue never stops and nothing is lost.',
  },
  {
    q: 'Can a cashier see another shop\u2019s sales?',
    a: 'Only if you let them. Each person is set to the shops they work at, and a role can be narrowed further so someone sees only the records they created. The server applies it on every request, so it holds on the phone and through the API as well, not just on screen.',
  },
  {
    q: 'Will it work on a phone?',
    a: 'Yes. The web app runs on the computer at the counter and on a phone browser, and there is a mobile app on the same APIs. Printers, cash drawers and label printers connect to the counter PC.',
  },
  {
    q: 'Can I run more than one shop?',
    a: 'Yes, and it is built for it: stock per shop, transfers between them, staff assigned to their own branch, and reports for one shop or all of them. Your plan sets how many shops and counters you can have.',
  },
  {
    q: 'What does it cost, and can I stop?',
    a: 'Every new business starts on a free trial with no card. After that you pick a plan — the current prices are on this page, read live from the app. You can change plan or stop renewing whenever you like; nothing is locked in.',
  },
  {
    q: 'Is my shop\u2019s data mixed in with anyone else\u2019s?',
    a: 'No. Every record carries the business it belongs to, and the server adds that from your session, never from anything the browser sends. One business cannot ask for another\u2019s data even by guessing.',
  },
]
