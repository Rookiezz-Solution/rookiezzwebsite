/* Drawn pictures of our two apps, for the tablet on the home page. The menus follow each product's own features;
   the names and numbers are made up. Everything is sized in --u, one unit of a tablet drawn 690 wide. */

function Screen({ icon, name, menu, title, badge, user, children }: { icon: string; name: string; menu: string[]; title: string; badge: string; user: string; children: React.ReactNode }) {
  return (
    <div className="ps-screen">
      <div className="pd-menu">
        <div>
          <i>{icon}</i>
          {name}
        </div>
        {menu.map((m) => (
          <p key={m}>{m}</p>
        ))}
      </div>
      <div className="pd-main">
        <div className="pd-top">
          {title}
          <small>{badge}</small>
          <i>{user}</i>
        </div>
        {children}
      </div>
    </div>
  );
}

function Totals({ items }: { items: [label: string, value: string, note: string][] }) {
  return (
    <div className="pd-totals">
      {items.map(([label, value, note]) => (
        <div key={label}>
          {label}
          <b>{value}</b>
          <small>{note}</small>
        </div>
      ))}
    </div>
  );
}

function Panel({ title, note, className, children }: { title: string; note?: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={`pd-panel ${className ?? ""}`}>
      <h4>
        {title}
        {note && <small>{note}</small>}
      </h4>
      {children}
    </div>
  );
}

const shades = ["#5416b5", "#a45ad0", "#d9c2f3"];

/** Ring chart with its legend. The shares add up to 100. */
function Ring({ total, parts }: { total: string; parts: [label: string, share: number][] }) {
  return (
    <div className="pd-ring">
      <svg viewBox="0 0 42 42" fill="none" strokeWidth="6">
        {parts.map(([label, share], i) => {
          const before = parts.slice(0, i).reduce((sum, p) => sum + p[1], 0);
          return <circle key={label} cx="21" cy="21" r="16" pathLength="100" stroke={shades[i]} strokeDasharray={`${share - 1.5} 100`} strokeDashoffset={-before} transform="rotate(-90 21 21)" />;
        })}
        <text x="21" y="22.8" textAnchor="middle">
          {total}
        </text>
      </svg>
      <div>
        {parts.map(([label, share], i) => (
          <p key={label}>
            <i style={{ background: shades[i] }} />
            {label} <b>{share}%</b>
          </p>
        ))}
      </div>
    </div>
  );
}

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/** A smooth line through the points, on a 300 x 100 board. Values run from 0 to 100. */
const line = (points: number[]) =>
  points
    .map((v, i) => {
      const step = 300 / (points.length - 1), x = i * step, y = 100 - v;
      return i ? `C${x - step / 2} ${100 - points[i - 1]} ${x - step / 2} ${y} ${x} ${y}` : `M0 ${y}`;
    })
    .join("");

export function ClinicScreen() {
  const visits = line([42, 58, 50, 72, 64, 88]);
  const queue = [
    ["T-15", "Priya S.", "Fever, 3 days", "Dr Kavya", "With doctor"],
    ["T-16", "Arun K.", "BP review", "Dr Kavya", "Waiting"],
    ["T-17", "Meena R.", "Sugar follow-up", "Dr Rahul", "Waiting"],
    ["T-18", "Joseph D.", "New patient", "Dr Rahul", "Waiting"],
  ];
  return (
    <Screen icon="+" name="Clinic" menu={["Dashboard", "Appointments", "Waiting room", "Patients", "Prescriptions", "Billing", "Reminders"]} title="Today at the clinic" badge="Sat, 10:40 am" user="KV">
      <Totals items={[["Booked", "24", "6 still to come"], ["Waiting", "3", "About 12 min"], ["Seen", "14", "5 new patients"], ["Collected", "₹9,450", "14 bills"]]} />
      <Panel title="Patients this week" note="Now / last week" className="pd-wide">
        <div className="pd-line">
          <svg viewBox="0 0 300 100" preserveAspectRatio="none" fill="none">
            <path d="M0 25H300M0 50H300M0 75H300" stroke="#e6dbf5" vectorEffect="non-scaling-stroke" />
            <path d={`${visits}V100H0Z`} fill="#5416b5" opacity="0.12" />
            <path d={line([34, 46, 54, 50, 58, 66])} stroke="#c9a9ec" strokeWidth="2" strokeDasharray="5 4" vectorEffect="non-scaling-stroke" />
            <path d={visits} stroke="#5416b5" strokeWidth="3" vectorEffect="non-scaling-stroke" />
          </svg>
          <div className="pd-days">
            {days.map((d) => (
              <small key={d}>{d}</small>
            ))}
          </div>
        </div>
      </Panel>
      <Panel title="Payments today">
        <Ring total="₹9,450" parts={[["UPI", 57], ["Cash", 28], ["Card", 15]]} />
      </Panel>
      <Panel title="Waiting room" note="Live" className="pd-wide">
        {queue.map(([token, name, reason, doctor, state]) => (
          <div key={token} className="pd-row">
            <i>{token}</i>
            <span>{name}</span>
            <small>{reason}</small>
            <small>{doctor}</small>
            <u>{state}</u>
          </div>
        ))}
      </Panel>
      <Panel title="WhatsApp reminders">
        {[["Lakshmi V.", "BP check"], ["Imran A.", "Refill"], ["Divya M.", "Review"], ["Suresh P.", "Sugar test"]].map(([name, why]) => (
          <p key={name}>
            {name} <b>{why}</b>
          </p>
        ))}
      </Panel>
    </Screen>
  );
}

export function RetailScreen() {
  const week = [[46, 13], [62, 17], [54, 14], [78, 22], [70, 19], [96, 28]];
  const top: [string, string, number][] = [["Silk saree, maroon", "₹14,400", 100], ["Cotton kurti, M", "₹9,800", 68], ["Linen saree, blue", "₹7,200", 50], ["Dupatta, printed", "₹4,150", 29]];
  return (
    <Screen icon="₹" name="Retail ERP" menu={["Dashboard", "POS billing", "Stock", "Purchases", "Customers", "Reorder list", "GST reports"]} title="Today at the shop" badge="Sat, 6:20 pm" user="RS">
      <Totals items={[["Sales", "₹48,200", "38 bills"], ["Profit", "₹12,900", "27% margin"], ["To collect", "₹6,300", "4 customers"], ["Low stock", "6", "items to reorder"]]} />
      <Panel title="Sales and profit" note="This week" className="pd-wide">
        <div className="pd-bars">
          {week.map(([sales, profit], i) => (
            <div key={i}>
              <i style={{ height: `${sales}%` }} />
              <i style={{ height: `${profit}%` }} />
            </div>
          ))}
        </div>
        <div className="pd-days">
          {days.map((d) => (
            <small key={d}>{d}</small>
          ))}
        </div>
      </Panel>
      <Panel title="Sales by type">
        <Ring total="₹48,200" parts={[["Sarees", 52], ["Kurtis", 31], ["Other", 17]]} />
      </Panel>
      <Panel title="Best sellers" note="Today" className="pd-wide">
        {top.map(([item, sold, share]) => (
          <div key={item} className="pd-sold">
            <span>{item}</span>
            <i>
              <i style={{ width: `${share}%` }} />
            </i>
            <b>{sold}</b>
          </div>
        ))}
      </Panel>
      <Panel title="Reorder next">
        {[["Silk saree", "2 left"], ["Dupatta", "3 left"], ["Cotton kurti, M", "4 left"], ["Blouse piece", "5 left"]].map(([item, left]) => (
          <p key={item}>
            {item} <b>{left}</b>
          </p>
        ))}
      </Panel>
    </Screen>
  );
}
