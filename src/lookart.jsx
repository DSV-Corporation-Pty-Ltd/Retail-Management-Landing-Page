/*
 * The nine panel pictures on "Have a proper look", drawn rather than captured.
 *
 * A screenshot of a 1600px screen, shrunk into a panel, is a grey smudge: you
 * can tell something is there but not what. These say the same thing in the
 * shapes that matter — a bill adding up, rows with a status on them, stock
 * running down, a week of takings — and stay readable at any size.
 *
 * They carry real words and real figures, not grey bars. Bars alone read as a
 * screen that has not finished loading, which is worse than a screenshot.
 *
 * Every one is the same white window on the same grid, so the three panels of a
 * group read as three views of one app rather than three unrelated drawings.
 */

const INK = '#1b2340'
const SOFT = '#6b7490'
const HEAD = '#99a1b8'
const LINE = '#e7ebf4'
const FILL = '#eef1f8'
const BLUE = '#2f6fe0'
const BLUE_SOFT = '#dbe8fc'
const GREEN = '#15855c'
const GREEN_SOFT = '#dbf3e8'
const AMBER = '#b9761b'
const AMBER_SOFT = '#fbeed6'
const RED = '#c23952'
const RED_SOFT = '#fadfe3'

function T({ x, y, children, size = 11, fill = INK, weight = 400, anchor = 'start' }) {
  return (
    <text x={x} y={y} fontSize={size} fill={fill} fontWeight={weight} textAnchor={anchor}>
      {children}
    </text>
  )
}

/* A column heading: small, upper case, and quiet. */
function H({ x, y, children, anchor = 'start' }) {
  return (
    <text
      x={x}
      y={y}
      fontSize="8"
      fill={HEAD}
      fontWeight="600"
      letterSpacing="0.6"
      textAnchor={anchor}
    >
      {children}
    </text>
  )
}

/* A status chip, sized to the word inside it. */
function Chip({ x, y, label, tint, ink }) {
  const w = label.length * 5.2 + 16
  return (
    <g>
      <rect x={x} y={y} width={w} height={17} rx={8.5} fill={tint} />
      <text x={x + w / 2} y={y + 12} fontSize="9" fill={ink} fontWeight="600" textAnchor="middle">
        {label}
      </text>
    </g>
  )
}

/* The window every picture sits in. */
function Frame({ children, section, crumb, action }) {
  return (
    <svg viewBox="0 0 520 330" className="lookart" role="img" aria-hidden="true">
      <rect x="0" y="0" width="520" height="330" rx="16" fill="#ffffff" />
      <path d="M0 16 A16 16 0 0 1 16 0 H504 A16 16 0 0 1 520 16 V44 H0 Z" fill="#f7f8fc" />
      <line x1="0" y1="44" x2="520" y2="44" stroke={LINE} strokeWidth="1" />
      <rect x="18" y="15" width="15" height="15" rx="4.5" fill={BLUE} />
      <T x={40} y={26} size={10} weight={600}>
        DSV Corp Retail
      </T>
      <T x={126} y={26} size={10} fill="#b4bbcd">
        ›
      </T>
      <T x={138} y={26} size={10} fill={SOFT}>
        {section}
      </T>
      {crumb ? (
        <T x={138} y={37} size={8} fill="#aab2c6">
          {crumb}
        </T>
      ) : null}
      {action ? (
        <g>
          <rect x="420" y="13" width="82" height="19" rx="9.5" fill={BLUE} />
          <text x="461" y="26" fontSize="9" fill="#fff" fontWeight="600" textAnchor="middle">
            {action}
          </text>
        </g>
      ) : (
        <g>
          <rect x="400" y="13" width="102" height="19" rx="9.5" fill="#eceff6" />
          <circle cx="412" cy="22.5" r="3" fill="#b4bbcd" />
          <T x={421} y={26} size={9} fill="#aab2c6">
            Search
          </T>
        </g>
      )}
      {children}
    </svg>
  )
}

/* A search field and two filter pills, above most of the lists. */
function Toolbar({ pills }) {
  return (
    <g>
      <rect x="20" y="58" width="286" height="24" rx="8" fill="#f7f8fc" stroke={LINE} />
      <circle cx="34" cy="70" r="3.5" fill="#b4bbcd" />
      <T x={44} y={74} size={9.5} fill="#a6aec2">
        Search
      </T>
      {pills.map((p, i) => (
        <g key={p}>
          <rect
            x={318 + i * 66}
            y="58"
            width="60"
            height="24"
            rx="12"
            fill={i === 0 ? BLUE_SOFT : '#f1f3f8'}
          />
          <text
            x={348 + i * 66}
            y="73.5"
            fontSize="9.5"
            fill={i === 0 ? BLUE : SOFT}
            fontWeight={i === 0 ? 600 : 400}
            textAnchor="middle"
          >
            {p}
          </text>
        </g>
      ))}
    </g>
  )
}

/* ---------------- At the counter ---------------- */

const GOODS = [
  ['Nandini Ghee', '₹310.00'],
  ['Samsung A15', '₹14,999.00'],
  ['Cotton Kurta', '₹899.00'],
  ['Thums Up 750ml', '₹45.00'],
  ['Sona Masoori', '₹310.00'],
  ['Paracetamol', '₹25.00'],
]

function Billing() {
  const tiles = []
  for (let i = 0; i < 6; i++) {
    const x = 20 + (i % 3) * 100
    const y = 96 + Math.floor(i / 3) * 104
    tiles.push(
      <g key={i}>
        <rect x={x} y={y} width={88} height={92} rx={10} fill="#fbfcfe" stroke={LINE} />
        <rect x={x + 10} y={y + 9} width={68} height={42} rx={7} fill={FILL} />
        <rect x={x + 31} y={y + 21} width={26} height={18} rx={4} fill="#dbe2f1" />
        <T x={x + 10} y={y + 65} size={8.5} weight={600}>
          {GOODS[i][0]}
        </T>
        <T x={x + 10} y={y + 79} size={9} fill={BLUE} weight={600}>
          {GOODS[i][1]}
        </T>
      </g>,
    )
  }
  const lines = [
    ['Nandini Ghee 500ml', '1 × ₹310.00', '₹310.00'],
    ['Thums Up 750ml', '1 × ₹45.00', '₹45.00'],
  ]
  return (
    <Frame section="Billing (POS)" crumb="Bill customers quickly at the counter">
      <rect x="20" y="58" width="268" height="24" rx="8" fill="#f7f8fc" stroke={LINE} />
      <circle cx="34" cy="70" r="3.5" fill="#b4bbcd" />
      <T x={44} y={74} size={9.5} fill="#a6aec2">
        Scan a barcode or search by name
      </T>
      {tiles}

      <rect x="328" y="58" width="172" height="252" rx="12" fill="#fbfcfe" stroke={LINE} />
      <T x={340} y={76} size={10.5} weight={700}>
        Current bill
      </T>
      <Chip x={434} y={64} label="2 items" tint={BLUE_SOFT} ink={BLUE} />
      <line x1="340" y1="88" x2="488" y2="88" stroke={LINE} />
      {lines.map((l, i) => (
        <g key={i}>
          <T x={340} y={110 + i * 34} size={9.5} weight={600}>
            {l[0]}
          </T>
          <T x={340} y={123 + i * 34} size={8.5} fill={HEAD}>
            {l[1]}
          </T>
          <T x={488} y={113 + i * 34} size={10} weight={600} anchor="end">
            {l[2]}
          </T>
        </g>
      ))}
      <line x1="340" y1="186" x2="488" y2="186" stroke={LINE} />
      {[
        ['Taxable value', '₹333.38'],
        ['CGST', '₹10.81'],
        ['SGST', '₹10.81'],
      ].map((r, i) => (
        <g key={r[0]}>
          <T x={340} y={204 + i * 17} size={9} fill={SOFT}>
            {r[0]}
          </T>
          <T x={488} y={204 + i * 17} size={9} fill={SOFT} anchor="end">
            {r[1]}
          </T>
        </g>
      ))}
      <T x={340} y={270} size={11} weight={700}>
        Total
      </T>
      <T x={488} y={271} size={14} weight={700} anchor="end">
        ₹355.00
      </T>
      <rect x="340" y="283" width="148" height="20" rx="10" fill={BLUE} />
      <text x="414" y="297" fontSize="9.5" fill="#fff" fontWeight="600" textAnchor="middle">
        Collect ₹355.00
      </text>
    </Frame>
  )
}

/* A list with a status on every row — invoices, purchase orders, shifts. */
function List({ section, crumb, pills, cols, heads, rows, aligns }) {
  return (
    <Frame section={section} crumb={crumb}>
      <Toolbar pills={pills} />
      {heads.map((h, j) => (
        <H key={h} x={cols[j]} y={99} anchor={aligns && aligns[j] === 'end' ? 'end' : 'start'}>
          {h}
        </H>
      ))}
      <line x1="20" y1="107" x2="500" y2="107" stroke={LINE} />
      {rows.map((row, i) => {
        const y = 126 + i * 29
        return (
          <g key={i}>
            {i % 2 === 1 ? <rect x="20" y={y - 14} width="480" height="29" fill="#fbfcfe" /> : null}
            {row.cells.map((c, j) => (
              <T
                key={j}
                x={cols[j]}
                y={y}
                size={j === 0 ? 9.5 : 9}
                weight={j === 0 ? 600 : 400}
                fill={j === 0 ? INK : SOFT}
                anchor={aligns && aligns[j] === 'end' ? 'end' : 'start'}
              >
                {c}
              </T>
            ))}
            <Chip x={cols[cols.length - 1]} y={y - 12} label={row.pill} tint={row.tint} ink={row.ink} />
          </g>
        )
      })}
    </Frame>
  )
}

function Invoices() {
  return (
    <List
      section="Invoices"
      crumb="GST invoices and returns"
      pills={['All', 'Paid']}
      cols={[20, 124, 210, 352, 404]}
      aligns={['start', 'start', 'start', 'end', 'start']}
      heads={['BILL NO.', 'DATE', 'CUSTOMER', 'TOTAL', 'STATUS']}
      rows={[
        { cells: ['MAIN-C1-00143', '18 Dec', 'Walk-in customer', '₹270.00'], pill: 'Paid', tint: GREEN_SOFT, ink: GREEN },
        { cells: ['MAIN-C1-00142', '18 Dec', 'Walk-in customer', '₹180.00'], pill: 'Paid', tint: GREEN_SOFT, ink: GREEN },
        { cells: ['MAIN-C2-00012', '18 Dec', 'Anjali Desai', '₹360.00'], pill: 'Part paid', tint: AMBER_SOFT, ink: AMBER },
        { cells: ['MAIN-C1-00141', '18 Dec', 'Walk-in customer', '₹15,943.00'], pill: 'Paid', tint: GREEN_SOFT, ink: GREEN },
        { cells: ['MAIN-WI-00006', '17 Dec', 'Anjali Desai', '₹15,044.00'], pill: 'Unpaid', tint: RED_SOFT, ink: RED },
        { cells: ['MAIN-WI-00005', '17 Dec', 'Pavan', '₹350.00'], pill: 'Paid', tint: GREEN_SOFT, ink: GREEN },
        { cells: ['MAIN-WI-00004', '17 Dec', 'Anjali Desai', '₹1,769.50'], pill: 'Part paid', tint: AMBER_SOFT, ink: AMBER },
      ]}
    />
  )
}

function Shifts() {
  return (
    <List
      section="Shifts"
      crumb="Who had which counter, and whether it added up"
      pills={['All', 'Open']}
      cols={[20, 116, 212, 348, 404]}
      aligns={['start', 'start', 'start', 'end', 'start']}
      heads={['COUNTER', 'CASHIER', 'OPENED', 'COUNTED', 'RESULT']}
      rows={[
        { cells: ['Counter 2', 'Meraj Cashier', '5 Nov, 9:48 am', '₹0.00'], pill: 'Short ₹1,240', tint: RED_SOFT, ink: RED },
        { cells: ['Counter 1', 'Pavan', '5 Nov, 9:47 am', '₹1,100.00'], pill: 'Matches', tint: GREEN_SOFT, ink: GREEN },
        { cells: ['Counter 2', 'Meraj Cashier', '3 Nov, 4:15 pm', '₹2,200.00'], pill: 'Matches', tint: GREEN_SOFT, ink: GREEN },
        { cells: ['Counter 1', 'Pavan', '3 Nov, 4:14 pm', '₹1,000.00'], pill: 'Matches', tint: GREEN_SOFT, ink: GREEN },
        { cells: ['Counter 2', 'Meraj Cashier', '3 Nov, 10:53 am', '₹1,681.00'], pill: 'Short ₹1,000', tint: RED_SOFT, ink: RED },
        { cells: ['Counter 1', 'Pavan', '2 Nov, 1:20 pm', '₹2,150.00'], pill: 'Matches', tint: GREEN_SOFT, ink: GREEN },
        { cells: ['Counter 1', 'Pavan', '2 Nov, 1:13 pm', '₹940.00'], pill: 'Matches', tint: GREEN_SOFT, ink: GREEN },
      ]}
    />
  )
}

/* ---------------- Behind the counter ---------------- */

/* Live stock: a quantity bar per product, running down as it sells. */
const SHELF = [
  ['Nandini Ghee 500ml', 'Shop 1', 0.86, '172'],
  ['Samsung Galaxy A15', 'Shop 1', 0.62, '31'],
  ['Cotton Kurta', 'Warehouse', 0.44, '88'],
  ['Thums Up 750ml', 'Shop 2', 0.93, '410'],
  ['Paracetamol 500mg', 'Shop 1', 0.18, '9'],
  ['Sona Masoori Rice', 'Warehouse', 0.71, '126'],
]

function Stock() {
  return (
    <Frame section="Stock" crumb="What is on the shelf, shop by shop">
      <Toolbar pills={['All shops', 'Low']} />
      <H x={20} y={99}>
        PRODUCT
      </H>
      <H x={196} y={99}>
        IN STOCK
      </H>
      <H x={500} y={99} anchor="end">
        QTY
      </H>
      <line x1="20" y1="107" x2="500" y2="107" stroke={LINE} />
      {SHELF.map((row, i) => {
        const y = 113 + i * 33
        const low = row[2] < 0.3
        return (
          <g key={row[0]}>
            {i % 2 === 1 ? <rect x="20" y={y} width="480" height="33" fill="#fbfcfe" /> : null}
            <T x={20} y={y + 15} size={9.5} weight={600}>
              {row[0]}
            </T>
            <T x={20} y={y + 26} size={8.5} fill={HEAD}>
              {row[1]}
            </T>
            <rect x={196} y={y + 14} width={214} height={8} rx={4} fill={FILL} />
            <rect
              x={196}
              y={y + 14}
              width={Math.round(214 * row[2])}
              height={8}
              rx={4}
              fill={low ? RED : GREEN}
              opacity="0.8"
            />
            <T x={500} y={y + 21} size={10.5} weight={700} anchor="end" fill={low ? RED : INK}>
              {row[3]}
            </T>
          </g>
        )
      })}
    </Frame>
  )
}

function Buying() {
  return (
    <List
      section="Purchase orders"
      crumb="Order stock from suppliers"
      pills={['All', 'Sent']}
      cols={[20, 128, 240, 350, 404]}
      aligns={['start', 'start', 'start', 'end', 'start']}
      heads={['ORDER NO.', 'SUPPLIER', 'EXPECTED', 'TOTAL', 'STATUS']}
      rows={[
        { cells: ['MAIN-PO-00029', 'Tiruppur Cotton', '18 Dec', '₹51,280.00'], pill: 'Received', tint: GREEN_SOFT, ink: GREEN },
        { cells: ['MAIN-PO-00028', 'Shree Electronics', '18 Dec', '₹38,240.00'], pill: 'Sent', tint: BLUE_SOFT, ink: BLUE },
        { cells: ['MAIN-PO-00027', 'Nandini Foods', '18 Dec', '₹9,120.00'], pill: 'Part', tint: AMBER_SOFT, ink: AMBER },
        { cells: ['MAIN-PO-00026', 'E2E Never Supplier', '20 Dec', '₹1,190.00'], pill: 'Sent', tint: BLUE_SOFT, ink: BLUE },
        { cells: ['MAIN-PO-00025', 'Fresh Farms', '21 Dec', '₹5,460.00'], pill: 'Received', tint: GREEN_SOFT, ink: GREEN },
        { cells: ['MAIN-PO-00024', 'Sharma Traders', '22 Dec', '₹2,840.00'], pill: 'Draft', tint: '#edf0f6', ink: '#7e879f' },
        { cells: ['MAIN-PO-00023', 'Nandini Foods', '22 Dec', '₹7,310.00'], pill: 'Received', tint: GREEN_SOFT, ink: GREEN },
      ]}
    />
  )
}

/* Transfers: one shop sending, the other accepting. */
function Transfers() {
  const shop = (x, name, where, count, tint, ink) => (
    <g>
      <rect x={x} y="76" width="150" height="104" rx="12" fill="#fbfcfe" stroke={LINE} />
      <rect x={x + 14} y="92" width="28" height="24" rx="7" fill={tint} />
      <path
        d={'M' + (x + 20) + ' 101 h16 M' + (x + 20) + ' 107 h11'}
        stroke={ink}
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.75"
      />
      <T x={x + 52} y={103} size={11} weight={700}>
        {name}
      </T>
      <T x={x + 52} y={114} size={8.5} fill={HEAD}>
        {where}
      </T>
      <line x1={x + 14} y1="130" x2={x + 136} y2="130" stroke={LINE} />
      <T x={x + 14} y={150} size={9} fill={SOFT}>
        Items on the move
      </T>
      <T x={x + 136} y={151} size={13} weight={700} anchor="end" fill={ink}>
        {count}
      </T>
      <T x={x + 14} y={167} size={8.5} fill={HEAD}>
        3 lines · 2 batches
      </T>
    </g>
  )
  return (
    <Frame section="Transfers" crumb="Stock moving between your shops">
      {shop(20, 'Shop 1', 'Dispatching', '24', BLUE_SOFT, BLUE)}
      {shop(350, 'Shop 2', 'Accepting', '24', GREEN_SOFT, GREEN)}
      <path d="M186 128 H334" stroke="#c8cfdf" strokeWidth="2" strokeDasharray="6 7" strokeLinecap="round" />
      <path d="M326 121 L338 128 L326 135 Z" fill="#c8cfdf" />
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          x={200 + i * 42}
          y={114}
          width="28"
          height="28"
          rx="7"
          fill={i === 2 ? BLUE_SOFT : FILL}
          stroke={i === 2 ? BLUE : LINE}
        />
      ))}
      <T x={260} y={163} size={8.5} fill="#aab2c6" anchor="middle">
        In transit
      </T>

      <rect x="20" y="200" width="480" height="110" rx="12" fill="#fbfcfe" stroke={LINE} />
      <H x={36} y={219}>
        TRANSFER
      </H>
      <H x={180} y={219}>
        ITEMS
      </H>
      <H x={300} y={219}>
        SENT
      </H>
      {[
        ['MAIN-TR-00014', '12 items', '18 Dec', 'Accepted', GREEN_SOFT, GREEN],
        ['MAIN-TR-00013', '24 items', '18 Dec', 'In transit', BLUE_SOFT, BLUE],
        ['MAIN-TR-00012', '6 items', '17 Dec', 'Accepted', GREEN_SOFT, GREEN],
      ].map((r, i) => (
        <g key={r[0]}>
          <T x={36} y={246 + i * 24} size={9.5} weight={600}>
            {r[0]}
          </T>
          <T x={180} y={246 + i * 24} size={9} fill={SOFT}>
            {r[1]}
          </T>
          <T x={300} y={246 + i * 24} size={9} fill={SOFT}>
            {r[2]}
          </T>
          <Chip x={400} y={234 + i * 24} label={r[3]} tint={r[4]} ink={r[5]} />
        </g>
      ))}
    </Frame>
  )
}

/* ---------------- Across the business ---------------- */

const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S']

function Day() {
  const bars = [0.42, 0.68, 0.55, 0.81, 0.36, 0.94, 0.62]
  const tiles = [
    ['Today', '₹12,480', BLUE_SOFT],
    ['This month', '₹52,567.50', GREEN_SOFT],
    ['This year', '₹75.5K', AMBER_SOFT],
  ]
  return (
    <Frame section="Dashboard" crumb="Everything you can work on today">
      {tiles.map((t, i) => {
        const x = 20 + i * 164
        return (
          <g key={t[0]}>
            <rect x={x} y="60" width="152" height="66" rx="12" fill="#fbfcfe" stroke={LINE} />
            <T x={x + 14} y={82} size={9} fill={HEAD}>
              {t[0]}
            </T>
            <T x={x + 14} y={105} size={16} weight={700}>
              {t[1]}
            </T>
            <circle cx={x + 128} cy={88} r="11" fill={t[2]} />
          </g>
        )
      })}

      <rect x="20" y="142" width="480" height="168" rx="12" fill="#fbfcfe" stroke={LINE} />
      <T x={36} y={166} size={11} weight={700}>
        Sales by day
      </T>
      <T x={36} y={179} size={8.5} fill={HEAD}>
        Last seven days, all shops
      </T>
      <T x={484} y={167} size={9} fill={SOFT} anchor="end">
        ₹1,546.10 average
      </T>
      {[0, 1, 2].map((i) => (
        <line key={i} x1="36" y1={212 + i * 25} x2="484" y2={212 + i * 25} stroke={LINE} />
      ))}
      {bars.map((v, i) => {
        const h = Math.round(84 * v)
        return (
          <g key={i}>
            <rect
              x={48 + i * 63}
              y={287 - h}
              width="34"
              height={h}
              rx="6"
              fill={i === 5 ? BLUE : '#a6c3f3'}
            />
            <text x={65 + i * 63} y="302" fontSize="8.5" fill={HEAD} textAnchor="middle">
              {DAYS[i]}
            </text>
          </g>
        )
      })}
      <line x1="36" y1="287" x2="484" y2="287" stroke="#dde3ef" strokeWidth="1.5" />
    </Frame>
  )
}

/* The books: income one side, costs the other, the profit underlined. */
function Books() {
  const side = (x, title, tint, ink, rows, total) => (
    <g>
      <rect x={x} y="58" width="232" height="178" rx="12" fill="#fbfcfe" stroke={LINE} />
      <rect x={x + 14} y="72" width="24" height="24" rx="7" fill={tint} />
      <T x={x + 46} y={83} size={11} weight={700}>
        {title}
      </T>
      <T x={x + 46} y={94} size={8.5} fill={HEAD}>
        1 Apr 2026 – 21 Dec 2026
      </T>
      {rows.map((r, i) => (
        <g key={r[0]}>
          <T x={x + 14} y={124 + i * 24} size={9} fill={SOFT}>
            {r[0]}
          </T>
          <T x={x + 218} y={124 + i * 24} size={9.5} anchor="end">
            {r[1]}
          </T>
        </g>
      ))}
      <line x1={x + 14} y1="208" x2={x + 218} y2="208" stroke={LINE} />
      <T x={x + 14} y={224} size={10} weight={700}>
        Total
      </T>
      <T x={x + 218} y={225} size={12} weight={700} anchor="end" fill={ink}>
        {total}
      </T>
    </g>
  )
  return (
    <Frame section="Accounting" crumb="Profit and loss">
      {side(20, 'Income', GREEN_SOFT, GREEN, [
        ['Sales', '₹39,119.50'],
        ['Other income', '₹1,217.52'],
        ['Shipping', '₹800.00'],
      ], '₹41,137.02')}
      {side(268, 'Costs', RED_SOFT, RED, [
        ['Cost of goods sold', '₹29,119.50'],
        ['Expenses', '₹8,000.00'],
        ['Rent', '₹2,000.00'],
      ], '₹39,119.50')}
      <rect x="20" y="252" width="480" height="58" rx="12" fill={BLUE_SOFT} />
      <T x={40} y={276} size={11} weight={700} fill="#214f9e">
        Net profit
      </T>
      <T x={40} y={292} size={8.5} fill="#5b7cbe">
        After cost of goods and expenses
      </T>
      <T x={480} y={288} size={20} weight={700} anchor="end" fill="#1b4aa0">
        ₹2,017.52
      </T>
    </Frame>
  )
}

/* Who sees what: a role per row, and what each one may do. */
const ROLES = [
  ['Owner', 'Everything, every shop', [1, 1, 1, 1, 1, 1]],
  ['Store manager', 'This shop only', [1, 1, 1, 0, 1, 0]],
  ['Cashier', 'Own records only', [1, 1, 0, 0, 0, 0]],
  ['Stock staff', 'No prices', [1, 0, 1, 0, 0, 0]],
  ['Accountant', 'No discounts', [1, 1, 1, 1, 0, 0]],
]
const PERMS = ['Bill', 'Stock', 'Buy', 'Books', 'Team', 'Setup']

function Roles() {
  return (
    <Frame section="Roles & permissions" crumb="Who may do what" action="New role">
      <H x={20} y={74}>
        ROLE
      </H>
      {PERMS.map((perm, j) => (
        <H key={perm} x={228 + j * 47} y={74} anchor="middle">
          {perm.toUpperCase()}
        </H>
      ))}
      <line x1="20" y1="84" x2="500" y2="84" stroke={LINE} />
      {ROLES.map((role, i) => {
        const y = 92 + i * 46
        return (
          <g key={role[0]}>
            {i % 2 === 1 ? <rect x="20" y={y} width="480" height="46" rx="8" fill="#fbfcfe" /> : null}
            <rect x={24} y={y + 13} width="20" height="20" rx="6" fill={i === 0 ? BLUE_SOFT : FILL} />
            <T x={54} y={y + 21} size={10.5} weight={600}>
              {role[0]}
            </T>
            <T x={54} y={y + 33} size={8.5} fill={HEAD}>
              {role[1]}
            </T>
            {role[2].map((on, j) =>
              on ? (
                <g key={j}>
                  <circle cx={228 + j * 47} cy={y + 23} r="8" fill={BLUE} />
                  <path
                    d={'M' + (224 + j * 47) + ' ' + (y + 23) + ' l3 3 l5 -6'}
                    stroke="#fff"
                    strokeWidth="1.8"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
              ) : (
                <circle key={j} cx={228 + j * 47} cy={y + 23} r="8" fill="none" stroke="#dbe0ec" strokeWidth="2" />
              ),
            )}
          </g>
        )
      })}
    </Frame>
  )
}

const ART = {
  billing: Billing,
  invoices: Invoices,
  shifts: Shifts,
  stock: Stock,
  buying: Buying,
  transfers: Transfers,
  day: Day,
  books: Books,
  roles: Roles,
}

export default function LookArt({ name }) {
  const Picture = ART[name]
  if (!Picture) return null
  return <Picture />
}
