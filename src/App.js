import { useState, useEffect, useCallback, useRef } from "react";
import * as XLSX from "xlsx";

function exportOrdersToXlsx(orders, filename = "Priority_Waste_Orders") {
  const rows = [];
  for (const o of orders) {
    for (const it of o.items) {
      rows.push({
        "Order ID": o.orderId,
        "Order Date": new Date(o.date).toLocaleDateString(),
        "Location": o.location,
        "First Name": o.firstName,
        "Last Name": o.lastName,
        "Nickname": o.nickname || "",
        "Cost Center": o.costCenter,
        "Package": o.package,
        "Item Code": it.code,
        "Item Description": it.desc,
        "Qty": it.qty,
        "Size": it.sizeDisplay,
        "CSR Ordered Date": o.csrOrderedDate || "",
      });
    }
  }
  const ws = XLSX.utils.json_to_sheet(rows);
  const colWidths = [
    {wch:16},{wch:12},{wch:16},{wch:12},{wch:14},{wch:10},{wch:36},{wch:24},
    {wch:10},{wch:24},{wch:5},{wch:16},{wch:16}
  ];
  ws["!cols"] = colWidths;
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Orders");
  XLSX.writeFile(wb, `${filename}.xlsx`);
}

// ─── DEFAULT DATA ───────────────────────────────────────────────
const DEFAULT_LOCATIONS = [
  "Auburn Hills","Clinton Twp","Detroit","Flint","Hamtramck",
  "Indianapolis","Pontiac","Romulus","Saginaw","Sterling Heights","Toledo","Wayne"
];

const DEFAULT_COST_CENTERS = {
  "Flint": [
    "60022 Sanitation Spec Flint","60012 Res Refuse Spec Flint","50010 Rolloff Refuse Spec",
    "70012 FEL Refuse Spec Flint","50012 RO Refuse Spec Flint","60042 Resi Indirect Hourly Flint",
    "90042 Maint Indirect Hourly"
  ],
  "Auburn Hills": [
    "90043 Maintenance Hourly","60013 Residential Refuse Spc","60023 Sanitation Spc North Det",
    "50010 Roll Off Refuse Spc","70010 Front Load Refuse Spc","70013 FEL Refuse Spec",
    "60043 Resi Indirect Hourly Brown Rd","60014 Residential Refuse Spc"
  ],
  "Romulus": [
    "60041 Resi Indirect Hourly Romulus","60011 Residential Refuse Specialist",
    "55010 HH Refuse Specialist","70010 Front Load Refuse Specialist",
    "60021 Sanitation Specialist Romulus","50010 Roll Off Refuse Specialist",
    "82010 TS Hauling-Drivers TLC","55010 Roll Off-Drivers TLC",
    "91040 Maintenance","90040 Maintenance","90041 Maint Hourly Romulus"
  ],
  "Saginaw": [
    "60014 Resi Refuse Spec Saginaw","70014 FEL Refuse Spec Saginaw",
    "60024 Sanitation Spec Saginaw","90044 Maintenance"
  ],
  "Hamtramck": [
    "90040 Maintenance","90045 Maint Hourly Ham","60015 Resi Refuse Specialist",
    "60040 Resi Indirect Hourly Detroit","Wolverine","60025 Resi Sanitation Spec Ham",
    "70010 Front Load Refuse Specialist","82010 TS Hauling-Drivers TLC",
    "50010 Roll Off Refuse Specialist","60025 Sanitation Specialist",
    "60045 Resi Indirect Hourly Ham","70040 Front Load Indirect Hourly"
  ],
  "Wayne": [
    "Managers","60019 Residential Refuse Specialist","60029 Residential Sani Specialist",
    "70019 FEL Refuse Spec Wayne","60049 Resi Indirect Hourly Wayne","90049 Maintenance Wayne"
  ],
  "Indianapolis": [
    "92040 Maint Hourly Indy","72040 Indirect Hourly Indy","52010 Roll Off Refuse Spec Indy",
    "72010 FEL Refuse Spec Indy","62010 Resi Refuse Spec Indy",
    "62040 Resi Indirect Hourly Indy","62020 Sanitation Spec Indy"
  ],
  "Pontiac": [
    "85038 Pontiac Direct Hourly","82018 TS Hauling Refuse Spec"
  ],
  "Toledo": [
    "73010 FEL Refuse Spec Toledo","53010 RO Refuse Spec Toledo","93040 Maintenance Toledo"
  ],
  "Sterling Heights": [
    "90047 Maintenance SH","60017 Resi Refuse Spec SH","60027 Sanitation Spec SH",
    "60018 Resi Refuse Spec SH","50017 RO Refuse Spec SH","70017 FEL Refuse Spec SH",
    "60047 Resi Indirect Hourly SH"
  ],
  "Detroit": [
    "81030 JFONS Direct Hourly","81040 JFONS Indirect Hourly",
    "60020 Sanitation Specialist Detroit","60010 Residential Refuse Specialist",
    "60050 Residential Salaried Detroit","60013 Residential Refuse Specialist"
  ],
  "Clinton Twp": []
};

const DEFAULT_PACKAGES = [
  {
    name: "Driver (Refuse)",
    items: [
      { code: "PT20EN", desc: "Pant Blend Envis", qty: 12, sizeType: "pant" },
      { code: "SP14EN", desc: "Shirt Blend LS Envis", qty: 6, sizeType: "shirt" },
      { code: "SP24EN", desc: "Shirt Blend SS Envis", qty: 6, sizeType: "shirt" },
      { code: "JT50EN", desc: "Jacket Lined Envis", qty: 2, sizeType: "jacket" },
    ]
  },
  {
    name: "Loader (Sanitation)",
    items: [
      { code: "PT20EN", desc: "Pant Blend Envis", qty: 12, sizeType: "pant" },
      { code: "SP14EN", desc: "Shirt Blend LS Envis", qty: 6, sizeType: "shirt" },
      { code: "SP24EN", desc: "Shirt Blend SS Envis", qty: 6, sizeType: "shirt" },
      { code: "JT50EN", desc: "Jacket Lined Envis", qty: 2, sizeType: "jacket" },
    ]
  },
  {
    name: "Mech./Maint./TrSta (JFONS)",
    items: [
      { code: "PT20EN", desc: "Pant Blend Envis", qty: 12, sizeType: "pant" },
      { code: "SP14EN", desc: "Shirt Blend LS Envis", qty: 12, sizeType: "shirt" },
      { code: "763H", desc: "Jacket Duck Hood", qty: 2, sizeType: "jacket" },
      { code: "CC14NV", desc: "Coverall Cotton", qty: 2, sizeType: "coverall" },
    ]
  },
  {
    name: "Welder",
    items: [
      { code: "QP14NE", desc: "Pant FR Envis", qty: 12, sizeType: "pant" },
      { code: "QS40NE", desc: "Shirt FR Envis", qty: 12, sizeType: "shirt" },
      { code: "CECTNV", desc: "Coverall FR", qty: 2, sizeType: "coverall" },
      { code: "763H", desc: "Jacket Duck Hood", qty: 2, sizeType: "jacket" },
    ]
  },
  {
    name: "Managers",
    items: [
      { code: "PT20EN", desc: "Pant Blend Envis", qty: 4, sizeType: "pant" },
      { code: "SP14EN", desc: "Shirt Blend LS Envis", qty: 2, sizeType: "shirt" },
      { code: "SP24EN", desc: "Shirt Blend SS Envis", qty: 2, sizeType: "shirt" },
      { code: "JT50EN", desc: "Jacket Lined Envis", qty: 1, sizeType: "jacket" },
    ]
  }
];

const PANT_WAISTS = [];
for (let w = 28; w <= 60; w += 2) PANT_WAISTS.push(String(w));
const PANT_INSEAMS = [];
for (let i = 28; i <= 36; i += 2) PANT_INSEAMS.push(String(i));
const SHIRT_SIZES = ["XS","SM","MD","LG","XL","2XL","3XL","4XL","5XL","6XL"];
const LENGTHS = ["Regular","Tall"];
const COVERALL_SIZES = ["36","38","40","42","44","46","48","50","52","54","56","58"];

// ─── STORAGE HELPERS ────────────────────────────────────────────
const KEYS = {
  orders: "pw-orders",
  config: "pw-config",
  counter: "pw-counter",
};

async function loadStorage(key, fallback) {
  try {
    const r = localStorage.getItem(key);
    return r ? JSON.parse(r) : fallback;
  } catch { return fallback; }
}
async function saveStorage(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch(e) { console.error(e); }
}

function genOrderId(counter) {
  const d = new Date();
  const yy = String(d.getFullYear()).slice(-2);
  const mm = String(d.getMonth()+1).padStart(2,"0");
  return `PW-${yy}${mm}-${String(counter).padStart(4,"0")}`;
}

// ─── COMPONENTS ─────────────────────────────────────────────────

function SizeInput({ item, sizes, onChange }) {
  if (item.sizeType === "pant") {
    return (
      <div style={{ display:"flex", gap:8, alignItems:"center", flexWrap:"wrap" }}>
        <label style={styles.sizeLabel}>Waist</label>
        <select style={styles.sizeSelect} value={sizes.waist||""} onChange={e => onChange({...sizes, waist:e.target.value})}>
          <option value="">Select</option>
          {PANT_WAISTS.map(w => <option key={w} value={w}>{w}</option>)}
        </select>
        <label style={styles.sizeLabel}>Inseam</label>
        <select style={styles.sizeSelect} value={sizes.inseam||""} onChange={e => onChange({...sizes, inseam:e.target.value})}>
          <option value="">Select</option>
          {PANT_INSEAMS.map(i => <option key={i} value={i}>{i}</option>)}
        </select>
      </div>
    );
  }
  if (item.sizeType === "shirt" || item.sizeType === "jacket") {
    const opts = SHIRT_SIZES;
    return (
      <div style={{ display:"flex", gap:8, alignItems:"center", flexWrap:"wrap" }}>
        <label style={styles.sizeLabel}>Size</label>
        <select style={styles.sizeSelect} value={sizes.size||""} onChange={e => onChange({...sizes, size:e.target.value})}>
          <option value="">Select</option>
          {opts.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <label style={styles.sizeLabel}>Length</label>
        <select style={styles.sizeSelect} value={sizes.length||""} onChange={e => onChange({...sizes, length:e.target.value})}>
          <option value="">Select</option>
          {LENGTHS.map(l => <option key={l} value={l}>{l}</option>)}
        </select>
      </div>
    );
  }
  if (item.sizeType === "coverall") {
    return (
      <div style={{ display:"flex", gap:8, alignItems:"center", flexWrap:"wrap" }}>
        <label style={styles.sizeLabel}>Size</label>
        <select style={styles.sizeSelect} value={sizes.size||""} onChange={e => onChange({...sizes, size:e.target.value})}>
          <option value="">Select</option>
          {COVERALL_SIZES.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <label style={styles.sizeLabel}>Length</label>
        <select style={styles.sizeSelect} value={sizes.length||""} onChange={e => onChange({...sizes, length:e.target.value})}>
          <option value="">Select</option>
          {LENGTHS.map(l => <option key={l} value={l}>{l}</option>)}
        </select>
      </div>
    );
  }
  return null;
}

function formatSize(item, sizes) {
  if (item.sizeType === "pant") return `${sizes.waist||"—"} x ${sizes.inseam||"—"}`;
  if (item.sizeType === "shirt" || item.sizeType === "jacket" || item.sizeType === "coverall")
    return `${sizes.size||"—"} / ${sizes.length||"—"}`;
  return "—";
}

function validateSizes(item, sizes) {
  if (item.sizeType === "pant") return sizes.waist && sizes.inseam;
  return sizes.size && sizes.length;
}

// ─── MAIN APP ───────────────────────────────────────────────────

export default function App() {
  const [view, setView] = useState("entry"); // entry | review | confirmed | history | admin
  const [loading, setLoading] = useState(true);

  // Config (admin-editable)
  const [locations, setLocations] = useState(DEFAULT_LOCATIONS);
  const [costCenters, setCostCenters] = useState(DEFAULT_COST_CENTERS);
  const [packages, setPackages] = useState(DEFAULT_PACKAGES);

  // Order form
  const [location, setLocation] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [nickname, setNickname] = useState("");
  const [costCenter, setCostCenter] = useState("");
  const [selectedPkg, setSelectedPkg] = useState("");
  const [itemSizes, setItemSizes] = useState({});

  // Orders
  const [orders, setOrders] = useState([]);
  const [orderCounter, setOrderCounter] = useState(1);
  const [pendingOrder, setPendingOrder] = useState(null);
  const [confirmedId, setConfirmedId] = useState("");
  const [formError, setFormError] = useState("");

  // History filters
  const [histFrom, setHistFrom] = useState("");
  const [histTo, setHistTo] = useState("");

  // Mobile detection
  const [isMobile, setIsMobile] = useState(window.innerWidth < 640);
  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);

  // Admin state
  const [adminTab, setAdminTab] = useState("packages"); // packages | locations | costcenters | orders
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [adminPwInput, setAdminPwInput] = useState("");
  const [adminPwError, setAdminPwError] = useState(false);
  const [editPkgIdx, setEditPkgIdx] = useState(null);
  const [editPkg, setEditPkg] = useState(null);
  const [newLocName, setNewLocName] = useState("");
  const [ccEditLoc, setCcEditLoc] = useState("");
  const [ccNewValue, setCcNewValue] = useState("");

  // Load from storage
  useEffect(() => {
    (async () => {
      const cfg = await loadStorage(KEYS.config, null);
      if (cfg) {
        if (cfg.locations) setLocations(cfg.locations);
        if (cfg.costCenters) setCostCenters(cfg.costCenters);
        if (cfg.packages) setPackages(cfg.packages);
      }
      const o = await loadStorage(KEYS.orders, []);
      setOrders(o);
      const c = await loadStorage(KEYS.counter, 1);
      setOrderCounter(c);
      setLoading(false);
    })();
  }, []);

  // Save config
  const saveConfig = useCallback(async (locs, cc, pkgs) => {
    await saveStorage(KEYS.config, { locations: locs, costCenters: cc, packages: pkgs });
  }, []);

  // Save orders
  const saveOrders = useCallback(async (o, c) => {
    await saveStorage(KEYS.orders, o);
    await saveStorage(KEYS.counter, c);
  }, []);

  // Reset form
  const resetForm = () => {
    setFirstName(""); setLastName(""); setNickname("");
    setCostCenter(""); setSelectedPkg(""); setItemSizes({});
    setFormError("");
  };

  // Get current package object
  const currentPkg = packages.find(p => p.name === selectedPkg);
  const locCostCenters = costCenters[location] || [];

  // Submit handler
  const handleSubmit = () => {
    if (!location) { setFormError("Select a location."); return; }
    if (!firstName.trim() || !lastName.trim()) { setFormError("First and last name are required."); return; }
    if (!costCenter) { setFormError("Select a cost center."); return; }
    if (!selectedPkg || !currentPkg) { setFormError("Select a uniform package."); return; }
    for (const item of currentPkg.items) {
      const s = itemSizes[item.code] || {};
      if (!validateSizes(item, s)) { setFormError(`Complete sizing for ${item.desc} (${item.code}).`); return; }
    }
    setFormError("");
    const order = {
      location, firstName: firstName.trim(), lastName: lastName.trim(),
      nickname: nickname.trim(), costCenter, package: selectedPkg,
      items: currentPkg.items.map(it => ({
        ...it, sizes: itemSizes[it.code] || {}, sizeDisplay: formatSize(it, itemSizes[it.code] || {})
      })),
      date: new Date().toISOString(),
    };
    setPendingOrder(order);
    setView("review");
  };

  // Confirm order
  const handleConfirm = async () => {
    const id = genOrderId(orderCounter);
    const saved = { ...pendingOrder, orderId: id, csrOrderedDate: "" };
    const newOrders = [saved, ...orders];
    const newCounter = orderCounter + 1;
    setOrders(newOrders);
    setOrderCounter(newCounter);
    await saveOrders(newOrders, newCounter);
    setConfirmedId(id);
    setPendingOrder(null);
    resetForm();
    setView("confirmed");
  };

  // History
  const filteredOrders = orders.filter(o => {
    const d = new Date(o.date);
    if (histFrom && d < new Date(histFrom)) return false;
    if (histTo && d > new Date(histTo + "T23:59:59")) return false;
    return true;
  });

  // ─── ADMIN HANDLERS ──────────────────────────────────────────
  const adminAddLocation = async () => {
    const n = newLocName.trim();
    if (!n || locations.includes(n)) return;
    const nl = [...locations, n].sort();
    const nc = { ...costCenters, [n]: [] };
    setLocations(nl); setCostCenters(nc); setNewLocName("");
    await saveConfig(nl, nc, packages);
  };
  const adminRemoveLocation = async (loc) => {
    const nl = locations.filter(l => l !== loc);
    const nc = { ...costCenters }; delete nc[loc];
    setLocations(nl); setCostCenters(nc);
    await saveConfig(nl, nc, packages);
  };
  const adminAddCostCenter = async () => {
    if (!ccEditLoc || !ccNewValue.trim()) return;
    const nc = { ...costCenters, [ccEditLoc]: [...(costCenters[ccEditLoc]||[]), ccNewValue.trim()] };
    setCostCenters(nc); setCcNewValue("");
    await saveConfig(locations, nc, packages);
  };
  const adminRemoveCostCenter = async (loc, cc) => {
    const nc = { ...costCenters, [loc]: (costCenters[loc]||[]).filter(c => c !== cc) };
    setCostCenters(nc);
    await saveConfig(locations, nc, packages);
  };
  const adminSavePackage = async () => {
    if (!editPkg || !editPkg.name.trim()) return;
    let np;
    if (editPkgIdx === null) { np = [...packages, editPkg]; }
    else { np = packages.map((p,i) => i === editPkgIdx ? editPkg : p); }
    setPackages(np); setEditPkgIdx(null); setEditPkg(null);
    await saveConfig(locations, costCenters, np);
  };
  const adminRemovePackage = async (idx) => {
    const np = packages.filter((_,i) => i !== idx);
    setPackages(np);
    await saveConfig(locations, costCenters, np);
  };
  const adminUpdateCsrDate = async (orderId, val) => {
    const no = orders.map(o => o.orderId === orderId ? {...o, csrOrderedDate: val} : o);
    setOrders(no);
    await saveOrders(no, orderCounter);
  };
  const adminDeleteOrder = async (orderId) => {
    const no = orders.filter(o => o.orderId !== orderId);
    setOrders(no);
    await saveOrders(no, orderCounter);
  };

  if (loading) return <div style={styles.loadWrap}><div style={styles.spinner}/><p style={{color:"#94a3b8",marginTop:16}}>Loading...</p></div>;

  // ─── RENDER ───────────────────────────────────────────────────
  return (
    <div style={styles.shell}>
      {/* NAV */}
      <nav style={{...styles.nav, ...(isMobile && {padding:"8px 14px"})}}>

        <div style={styles.brand}>
          <div style={styles.logoMark}>PW</div>
          <div>
            <div style={styles.brandTitle}>Priority Waste</div>
            <div style={styles.brandSub}>Order Entry</div>
          </div>
        </div>
        <div style={styles.navLinks}>
          <button style={view==="entry"||view==="review"||view==="confirmed"?styles.navActive:styles.navBtn} onClick={()=>{setView("entry");setPendingOrder(null);setConfirmedId("");}}>New Order</button>
          <button style={view==="history"?styles.navActive:styles.navBtn} onClick={()=>setView("history")}>Order History</button>
          <button style={view==="admin"?styles.navActive:styles.navBtn} onClick={()=>{setView("admin");if(!adminUnlocked){setAdminPwInput("");setAdminPwError(false);}}}>Admin</button>
        </div>
      </nav>

      <main style={styles.main}>
        {/* ── ORDER ENTRY ── */}
        {view === "entry" && (
          <div style={{...styles.card, ...(isMobile && {padding:"16px 14px 20px"})}}>
            <h2 style={styles.cardTitle}>New Uniform Order</h2>

            {/* Location */}
            <div style={styles.field}>
              <label style={styles.label}>Location</label>
              <select style={styles.select} value={location} onChange={e => { setLocation(e.target.value); setCostCenter(""); }}>
                <option value="">— Select Location —</option>
                {locations.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>

            {/* Employee */}
            <div style={{...styles.row3, ...(isMobile && {gridTemplateColumns:"1fr"})}}>

              <div style={styles.field}>
                <label style={styles.label}>First Name *</label>
                <input style={styles.input} value={firstName} onChange={e=>setFirstName(e.target.value)} placeholder="First"/>
              </div>
              <div style={styles.field}>
                <label style={styles.label}>Last Name *</label>
                <input style={styles.input} value={lastName} onChange={e=>setLastName(e.target.value)} placeholder="Last"/>
              </div>
              <div style={styles.field}>
                <label style={styles.label}>Nickname</label>
                <input style={styles.input} value={nickname} onChange={e=>setNickname(e.target.value)} placeholder="Optional"/>
              </div>
            </div>

            {/* Cost Center */}
            <div style={styles.field}>
              <label style={styles.label}>Cost Center</label>
              <select style={styles.select} value={costCenter} onChange={e=>setCostCenter(e.target.value)} disabled={!location}>
                <option value="">{location ? "— Select Cost Center —" : "— Select a location first —"}</option>
                {locCostCenters.map(cc => <option key={cc} value={cc}>{cc}</option>)}
              </select>
            </div>

            {/* Package */}
            <div style={styles.field}>
              <label style={styles.label}>Uniform Package</label>
              <select style={styles.select} value={selectedPkg} onChange={e=>{ setSelectedPkg(e.target.value); setItemSizes({}); }}>
                <option value="">— Select Package —</option>
                {packages.map(p => <option key={p.name} value={p.name}>{p.name}</option>)}
              </select>
            </div>

            {/* Items & Sizes */}
            {currentPkg && (
              <div style={styles.itemsWrap}>
                <h3 style={styles.itemsTitle}>Sizing — {currentPkg.name}</h3>
                <div style={styles.itemsGrid}>
                  {currentPkg.items.map(item => (
                    <div key={item.code} style={styles.itemCard}>
                      <div style={styles.itemHeader}>
                        <span style={styles.itemCode}>{item.code}</span>
                        <span style={styles.itemQty}>Qty: {item.qty}</span>
                      </div>
                      <div style={styles.itemDesc}>{item.desc}</div>
                      <SizeInput item={item} sizes={itemSizes[item.code]||{}} onChange={s => setItemSizes(prev=>({...prev,[item.code]:s}))}/>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {formError && <div style={styles.error}>{formError}</div>}
            <button style={styles.primaryBtn} onClick={handleSubmit}>Review Order</button>
          </div>
        )}

        {/* ── REVIEW ── */}
        {view === "review" && pendingOrder && (
          <div style={{...styles.card, ...(isMobile && {padding:"16px 14px 20px"})}}>
            <h2 style={styles.cardTitle}>Review Order</h2>
            <p style={styles.reviewSub}>Please verify the details below before confirming.</p>

            <div style={{overflowX:"auto"}}>
              <table style={styles.table}>
                <tbody>
                  <tr><td style={styles.th}>Location</td><td style={styles.td}>{pendingOrder.location}</td></tr>
                  <tr><td style={styles.th}>Employee</td><td style={styles.td}>{pendingOrder.firstName} {pendingOrder.lastName}{pendingOrder.nickname ? ` (${pendingOrder.nickname})` : ""}</td></tr>
                  <tr><td style={styles.th}>Cost Center</td><td style={styles.td}>{pendingOrder.costCenter}</td></tr>
                  <tr><td style={styles.th}>Package</td><td style={styles.td}>{pendingOrder.package}</td></tr>
                </tbody>
              </table>
            </div>

            <h3 style={{...styles.itemsTitle, marginTop:24}}>Items</h3>
            <div style={{overflowX:"auto"}}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.thCell}>Code</th><th style={styles.thCell}>Description</th>
                    <th style={styles.thCell}>Qty</th><th style={styles.thCell}>Size</th>
                  </tr>
                </thead>
                <tbody>
                  {pendingOrder.items.map(it => (
                    <tr key={it.code}>
                      <td style={styles.tdCell}>{it.code}</td><td style={styles.tdCell}>{it.desc}</td>
                      <td style={{...styles.tdCell,textAlign:"center"}}>{it.qty}</td><td style={styles.tdCell}>{it.sizeDisplay}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div style={{ marginTop:16, fontWeight:600, fontSize:15, color: "#1e293b" }}>Does this order look correct?</div>
            <div style={{...styles.reviewBtns, ...(isMobile && {flexDirection:"column"})}}>
              <button style={{...styles.primaryBtn, ...(isMobile && {width:"100%"})}} onClick={handleConfirm}>Yes — Submit Order</button>
              <button style={{...styles.secondaryBtn, ...(isMobile && {width:"100%"})}} onClick={()=>setView("entry")}>No — Edit Order</button>
            </div>
          </div>
        )}

        {/* ── CONFIRMED ── */}
        {view === "confirmed" && (
          <div style={{...styles.card, textAlign:"center"}}>
            <div style={styles.checkCircle}>✓</div>
            <h2 style={{...styles.cardTitle, color:"#006838"}}>Order Confirmed</h2>
            <p style={{fontSize:15,color:"#475569",margin:"8px 0 4px"}}>Your order is being processed.</p>
            <div style={styles.orderId}>Order ID: <strong>{confirmedId}</strong></div>
            <button style={{...styles.primaryBtn, marginTop:24}} onClick={()=>{setView("entry");setConfirmedId("");}}>Place Another Order</button>
          </div>
        )}

        {/* ── HISTORY ── */}
        {view === "history" && (
          <div style={{...styles.card, ...(isMobile && {padding:"16px 14px 20px"})}}>

            <h2 style={styles.cardTitle}>Order History</h2>
            <div style={styles.histFilters}>
              <div style={styles.field}>
                <label style={styles.label}>From</label>
                <input type="date" style={styles.input} value={histFrom} onChange={e=>setHistFrom(e.target.value)}/>
              </div>
              <div style={styles.field}>
                <label style={styles.label}>To</label>
                <input type="date" style={styles.input} value={histTo} onChange={e=>setHistTo(e.target.value)}/>
              </div>
              <button style={{...styles.secondaryBtn,alignSelf:"flex-end"}} onClick={()=>{setHistFrom("");setHistTo("");}}>Clear</button>
              <button style={{...styles.primaryBtn,alignSelf:"flex-end"}} onClick={()=>exportOrdersToXlsx(filteredOrders, "PW_Order_History")}>⬇ Export .xlsx</button>
            </div>
            {filteredOrders.length === 0 && <p style={{color:"#94a3b8",textAlign:"center",padding:32}}>No orders found.</p>}
            <div style={styles.histScroll}>
            {filteredOrders.map(o => (
              <div key={o.orderId} style={styles.histCard}>
                <div style={styles.histTop}>
                  <span style={styles.histId}>{o.orderId}</span>
                  <span style={styles.histDate}>{new Date(o.date).toLocaleDateString()} {new Date(o.date).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}</span>
                </div>
                <div style={styles.histRow}><span style={styles.histLabel}>Employee:</span> {o.firstName} {o.lastName}{o.nickname?` (${o.nickname})`:""}</div>
                <div style={styles.histRow}><span style={styles.histLabel}>Location:</span> {o.location}</div>
                <div style={styles.histRow}><span style={styles.histLabel}>Cost Center:</span> {o.costCenter}</div>
                <div style={styles.histRow}><span style={styles.histLabel}>Package:</span> {o.package}</div>
                <div style={{overflowX:"auto"}}>
                  <table style={{...styles.table, marginTop:8}}>
                    <thead><tr><th style={styles.thCell}>Code</th><th style={styles.thCell}>Desc</th><th style={styles.thCell}>Qty</th><th style={styles.thCell}>Size</th></tr></thead>
                    <tbody>{o.items.map(it=>(
                      <tr key={it.code}><td style={styles.tdCell}>{it.code}</td><td style={styles.tdCell}>{it.desc}</td><td style={{...styles.tdCell,textAlign:"center"}}>{it.qty}</td><td style={styles.tdCell}>{it.sizeDisplay}</td></tr>
                    ))}</tbody>
                  </table>
                </div>
              </div>
            ))}
            </div>
          </div>
        )}

        {/* ── ADMIN ── */}
        {view === "admin" && !adminUnlocked && (
          <div style={{...styles.card, textAlign:"center", maxWidth:360, margin:"60px auto"}}>
            <div style={{fontSize:28,marginBottom:8}}>🔒</div>
            <h2 style={{...styles.cardTitle, fontSize:18}}>Admin Access</h2>
            <p style={{color:C.textMuted, fontSize:13, marginTop:-12, marginBottom:16}}>Enter the admin password to continue.</p>
            <input
              type="password"
              style={{...styles.input, textAlign:"center", fontSize:18, letterSpacing:6, marginBottom:12}}
              value={adminPwInput}
              onChange={e => { setAdminPwInput(e.target.value); setAdminPwError(false); }}
              onKeyDown={e => { if(e.key==="Enter"){ if(adminPwInput==="1893"){setAdminUnlocked(true);setAdminPwError(false);}else{setAdminPwError(true);} } }}
              placeholder="••••"
              autoFocus
            />
            {adminPwError && <div style={styles.error}>Incorrect password.</div>}
            <button style={{...styles.primaryBtn, width:"100%"}} onClick={() => { if(adminPwInput==="1893"){setAdminUnlocked(true);setAdminPwError(false);}else{setAdminPwError(true);} }}>Unlock</button>
          </div>
        )}

        {view === "admin" && adminUnlocked && (
          <div style={{...styles.card, ...(isMobile && {padding:"16px 14px 20px"})}}>

            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
              <h2 style={{...styles.cardTitle,margin:0}}>Admin Panel</h2>
              <button style={styles.dangerSmBtn} onClick={()=>{setAdminUnlocked(false);setAdminPwInput("");}}>🔒 Lock</button>
            </div>
            <div style={styles.adminTabs}>
              {["packages","locations","costcenters","orders"].map(t => (
                <button key={t} style={adminTab===t?styles.adminTabActive:styles.adminTabBtn} onClick={()=>setAdminTab(t)}>
                  {{packages:"Packages",locations:"Locations",costcenters:"Cost Centers",orders:"Orders"}[t]}
                </button>
              ))}
            </div>

            {/* PACKAGES */}
            {adminTab === "packages" && (
              <div>
                {editPkg ? (
                  <div style={styles.adminEdit}>
                    <h3 style={styles.adminEditTitle}>{editPkgIdx===null?"Add Package":"Edit Package"}</h3>
                    <div style={styles.field}>
                      <label style={styles.label}>Package Name</label>
                      <input style={styles.input} value={editPkg.name} onChange={e=>setEditPkg({...editPkg,name:e.target.value})}/>
                    </div>
                    <h4 style={{margin:"12px 0 6px",fontSize:14,color:"#64748b"}}>Items</h4>
                    {editPkg.items.map((it,i) => (
                      <div key={i} style={styles.adminItemRow}>
                        <input style={{...styles.input,flex:1}} placeholder="Code" value={it.code} onChange={e=>{const ni=[...editPkg.items];ni[i]={...ni[i],code:e.target.value};setEditPkg({...editPkg,items:ni});}}/>
                        <input style={{...styles.input,flex:2}} placeholder="Description" value={it.desc} onChange={e=>{const ni=[...editPkg.items];ni[i]={...ni[i],desc:e.target.value};setEditPkg({...editPkg,items:ni});}}/>
                        <input style={{...styles.input,width:60}} placeholder="Qty" type="number" value={it.qty} onChange={e=>{const ni=[...editPkg.items];ni[i]={...ni[i],qty:parseInt(e.target.value)||0};setEditPkg({...editPkg,items:ni});}}/>
                        <select style={{...styles.select,width:100}} value={it.sizeType} onChange={e=>{const ni=[...editPkg.items];ni[i]={...ni[i],sizeType:e.target.value};setEditPkg({...editPkg,items:ni});}}>
                          <option value="pant">Pant</option><option value="shirt">Shirt</option><option value="jacket">Jacket</option><option value="coverall">Coverall</option>
                        </select>
                        <button style={styles.dangerSmBtn} onClick={()=>{const ni=editPkg.items.filter((_,j)=>j!==i);setEditPkg({...editPkg,items:ni});}}>✕</button>
                      </div>
                    ))}
                    <button style={styles.ghostBtn} onClick={()=>setEditPkg({...editPkg,items:[...editPkg.items,{code:"",desc:"",qty:1,sizeType:"shirt"}]})}>+ Add Item</button>
                    <div style={{display:"flex",gap:8,marginTop:12}}>
                      <button style={styles.primaryBtn} onClick={adminSavePackage}>Save Package</button>
                      <button style={styles.secondaryBtn} onClick={()=>{setEditPkg(null);setEditPkgIdx(null);}}>Cancel</button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <button style={{...styles.primaryBtn,marginBottom:12}} onClick={()=>{setEditPkgIdx(null);setEditPkg({name:"",items:[{code:"",desc:"",qty:1,sizeType:"shirt"}]});}}>+ Add Package</button>
                    {packages.map((p,i) => (
                      <div key={i} style={styles.adminListItem}>
                        <div style={{flex:1}}>
                          <strong>{p.name}</strong>
                          <span style={{color:"#94a3b8",marginLeft:8,fontSize:13}}>{p.items.length} items</span>
                        </div>
                        <button style={styles.linkBtn} onClick={()=>{setEditPkgIdx(i);setEditPkg({...p,items:p.items.map(it=>({...it}))});}}>Edit</button>
                        <button style={styles.dangerLinkBtn} onClick={()=>adminRemovePackage(i)}>Remove</button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* LOCATIONS */}
            {adminTab === "locations" && (
              <div>
                <div style={{display:"flex",gap:8,marginBottom:16}}>
                  <input style={{...styles.input,flex:1}} placeholder="New location name" value={newLocName} onChange={e=>setNewLocName(e.target.value)}/>
                  <button style={styles.primaryBtn} onClick={adminAddLocation}>Add</button>
                </div>
                {locations.map(l => (
                  <div key={l} style={styles.adminListItem}>
                    <span style={{flex:1}}>{l}</span>
                    <span style={{color:"#94a3b8",fontSize:13,marginRight:12}}>{(costCenters[l]||[]).length} cost centers</span>
                    <button style={styles.dangerLinkBtn} onClick={()=>adminRemoveLocation(l)}>Remove</button>
                  </div>
                ))}
              </div>
            )}

            {/* COST CENTERS */}
            {adminTab === "costcenters" && (
              <div>
                <div style={{display:"flex",gap:8,marginBottom:16,flexWrap:"wrap"}}>
                  <select style={{...styles.select,flex:1,minWidth:160}} value={ccEditLoc} onChange={e=>setCcEditLoc(e.target.value)}>
                    <option value="">— Select Location —</option>
                    {locations.map(l => <option key={l} value={l}>{l}</option>)}
                  </select>
                  <input style={{...styles.input,flex:2,minWidth:200}} placeholder="New cost center" value={ccNewValue} onChange={e=>setCcNewValue(e.target.value)}/>
                  <button style={styles.primaryBtn} onClick={adminAddCostCenter}>Add</button>
                </div>
                {locations.map(l => (costCenters[l]||[]).length > 0 && (
                  <div key={l} style={{marginBottom:16}}>
                    <div style={{fontWeight:700,fontSize:14,color:"#334155",marginBottom:4}}>{l}</div>
                    {(costCenters[l]||[]).map(cc => (
                      <div key={cc} style={{...styles.adminListItem,paddingLeft:16}}>
                        <span style={{flex:1,fontSize:13}}>{cc}</span>
                        <button style={styles.dangerLinkBtn} onClick={()=>adminRemoveCostCenter(l,cc)}>✕</button>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            )}

            {/* ORDERS (CSR) */}
            {adminTab === "orders" && (
              <div>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12,flexWrap:"wrap",gap:8}}>
                  <p style={{fontSize:13,color:"#64748b",margin:0}}>CSR: Enter the date garments were ordered. You may also delete erroneous orders.</p>
                  <button style={styles.primaryBtn} onClick={()=>exportOrdersToXlsx(orders, "PW_All_Orders")}>⬇ Export .xlsx</button>
                </div>
                {orders.length===0 && <p style={{color:"#94a3b8",textAlign:"center",padding:32}}>No orders yet.</p>}
                <div style={styles.histScroll}>
                {orders.map(o => (
                  <div key={o.orderId} style={styles.histCard}>
                    <div style={styles.histTop}>
                      <span style={styles.histId}>{o.orderId}</span>
                      <span style={styles.histDate}>{new Date(o.date).toLocaleDateString()}</span>
                    </div>
                    <div style={styles.histRow}><span style={styles.histLabel}>Employee:</span> {o.firstName} {o.lastName}</div>
                    <div style={styles.histRow}><span style={styles.histLabel}>Location:</span> {o.location}</div>
                    <div style={styles.histRow}><span style={styles.histLabel}>Package:</span> {o.package}</div>
                    <div style={{display:"flex",gap:8,alignItems:"center",marginTop:8,flexWrap:"wrap"}}>
                      <label style={{fontSize:13,fontWeight:600,color:"#334155"}}>CSR Ordered Date:</label>
                      <input type="date" style={{...styles.input,width:160}} value={o.csrOrderedDate||""} onChange={e=>adminUpdateCsrDate(o.orderId,e.target.value)}/>
                      <button style={styles.dangerSmBtn} onClick={()=>adminDeleteOrder(o.orderId)}>Delete Order</button>
                    </div>
                  </div>
                ))}
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

// ─── STYLES ─────────────────────────────────────────────────────
const C = {
  bg: "#f1f5f9",
  card: "#ffffff",
  border: "#e2e8f0",
  primary: "#006838",
  primaryHover: "#007a42",
  text: "#1e293b",
  textMuted: "#64748b",
  accent: "#00894a",
  danger: "#dc2626",
  dangerBg: "#fef2f2",
  successBg: "#f0fdf4",
  navBg: "#006838",
  navText: "#cbd5e1",
};

const styles = {
  shell: { fontFamily:"'Segoe UI','Helvetica Neue',Arial,sans-serif", background:C.bg, minHeight:"100vh", color:C.text },
  nav: { background:C.navBg, display:"flex", alignItems:"center", justifyContent:"space-between", padding:"0 24px", minHeight:56, flexWrap:"wrap", gap:8 },
  brand: { display:"flex", alignItems:"center", gap:10 },
  logoMark: { width:34, height:34, borderRadius:8, background:"linear-gradient(135deg,#00894a,#004d2a)", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800, fontSize:14, color:"#fff", letterSpacing:1 },
  brandTitle: { color:"#f8fafc", fontWeight:700, fontSize:16, lineHeight:"1.1" },
  brandSub: { color:"#94a3b8", fontSize:11, letterSpacing:1, textTransform:"uppercase" },
  navLinks: { display:"flex", gap:4 },
  navBtn: { background:"transparent", border:"none", color:C.navText, padding:"8px 14px", borderRadius:6, cursor:"pointer", fontSize:13, fontWeight:500 },
  navActive: { background:"rgba(255,255,255,.1)", border:"none", color:"#fff", padding:"8px 14px", borderRadius:6, cursor:"pointer", fontSize:13, fontWeight:600 },
  main: { maxWidth:800, margin:"0 auto", padding:"24px 16px 64px" },
  card: { background:C.card, borderRadius:12, border:`1px solid ${C.border}`, padding:"28px 28px 24px", boxShadow:"0 1px 3px rgba(0,0,0,.06)" },
  cardTitle: { margin:"0 0 20px", fontSize:22, fontWeight:700, color:C.text },
  field: { marginBottom:14 },
  label: { display:"block", fontSize:13, fontWeight:600, color:C.textMuted, marginBottom:4, letterSpacing:.3 },
  select: { width:"100%", padding:"9px 12px", borderRadius:8, border:`1px solid ${C.border}`, fontSize:14, color:C.text, background:"#fff", outline:"none", appearance:"auto" },
  input: { padding:"9px 12px", borderRadius:8, border:`1px solid ${C.border}`, fontSize:14, color:C.text, outline:"none", width:"100%", boxSizing:"border-box" },
  row3: { display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:12, marginBottom:2 },
  itemsWrap: { background:"#f8fafc", border:`1px solid ${C.border}`, borderRadius:10, padding:16, marginBottom:16 },
  itemsTitle: { margin:"0 0 12px", fontSize:15, fontWeight:700, color:C.primary },
  itemsGrid: { display:"flex", flexDirection:"column", gap:12 },
  itemCard: { background:"#fff", border:`1px solid ${C.border}`, borderRadius:8, padding:"12px 14px" },
  itemHeader: { display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:2 },
  itemCode: { fontWeight:700, fontSize:13, color:C.primary, letterSpacing:.5 },
  itemQty: { fontSize:12, color:C.textMuted, fontWeight:600 },
  itemDesc: { fontSize:13, color:C.textMuted, marginBottom:8 },
  sizeLabel: { fontSize:12, fontWeight:600, color:"#475569", minWidth:40 },
  sizeSelect: { padding:"6px 10px", borderRadius:6, border:`1px solid ${C.border}`, fontSize:13, color:C.text, background:"#fff", minWidth:80 },
  error: { background:C.dangerBg, color:C.danger, padding:"10px 14px", borderRadius:8, fontSize:13, fontWeight:600, marginBottom:12 },
  primaryBtn: { background:C.primary, color:"#fff", border:"none", padding:"10px 22px", borderRadius:8, fontSize:14, fontWeight:600, cursor:"pointer" },
  secondaryBtn: { background:"#fff", color:C.text, border:`1px solid ${C.border}`, padding:"10px 22px", borderRadius:8, fontSize:14, fontWeight:500, cursor:"pointer" },
  ghostBtn: { background:"transparent", color:C.primary, border:"none", padding:"6px 0", fontSize:13, fontWeight:600, cursor:"pointer" },
  linkBtn: { background:"transparent", color:C.primary, border:"none", fontSize:13, fontWeight:600, cursor:"pointer", padding:"4px 8px" },
  dangerLinkBtn: { background:"transparent", color:C.danger, border:"none", fontSize:13, fontWeight:500, cursor:"pointer", padding:"4px 8px" },
  dangerSmBtn: { background:C.dangerBg, color:C.danger, border:`1px solid #fecaca`, borderRadius:6, fontSize:12, fontWeight:600, cursor:"pointer", padding:"4px 10px" },
  reviewBtns: { display:"flex", gap:10, marginTop:16 },
  reviewSub: { color:C.textMuted, fontSize:14, marginTop:-12, marginBottom:16 },
  table: { width:"100%", borderCollapse:"collapse", fontSize:14 },
  th: { textAlign:"left", padding:"8px 12px", fontWeight:600, color:C.textMuted, fontSize:13, background:"#f8fafc", borderBottom:`1px solid ${C.border}`, width:130 },
  td: { padding:"8px 12px", borderBottom:`1px solid ${C.border}` },
  thCell: { textAlign:"left", padding:"8px 10px", fontWeight:600, color:C.textMuted, fontSize:12, background:"#f8fafc", borderBottom:`1px solid ${C.border}`, letterSpacing:.3, textTransform:"uppercase" },
  tdCell: { padding:"8px 10px", borderBottom:`1px solid ${C.border}`, fontSize:13 },
  checkCircle: { width:56, height:56, borderRadius:28, background:"#e6f4ec", border:"2px solid #006838", display:"inline-flex", alignItems:"center", justifyContent:"center", fontSize:28, color:"#006838", margin:"0 auto 12px" },
  orderId: { fontSize:16, color:C.text, marginTop:8 },
  histFilters: { display:"flex", gap:12, marginBottom:16, flexWrap:"wrap", alignItems:"flex-end" },
  histScroll: { maxHeight:600, overflowY:"auto" },
  histCard: { border:`1px solid ${C.border}`, borderRadius:8, padding:"12px 14px", marginBottom:10, background:"#fafbfc" },
  histTop: { display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:4 },
  histId: { fontWeight:700, fontSize:14, color:C.primary },
  histDate: { fontSize:12, color:C.textMuted },
  histRow: { fontSize:13, color:C.text, marginBottom:2 },
  histLabel: { fontWeight:600, color:C.textMuted, marginRight:4 },
  adminTabs: { display:"flex", gap:4, marginBottom:20, borderBottom:`1px solid ${C.border}`, paddingBottom:8, flexWrap:"wrap" },
  adminTabBtn: { background:"transparent", border:"none", color:C.textMuted, padding:"6px 14px", borderRadius:6, cursor:"pointer", fontSize:13, fontWeight:500 },
  adminTabActive: { background:C.primary, color:"#fff", border:"none", padding:"6px 14px", borderRadius:6, cursor:"pointer", fontSize:13, fontWeight:600 },
  adminEdit: { background:"#f8fafc", border:`1px solid ${C.border}`, borderRadius:10, padding:16 },
  adminEditTitle: { margin:"0 0 12px", fontSize:15, fontWeight:700 },
  adminItemRow: { display:"flex", gap:6, marginBottom:6, alignItems:"center", flexWrap:"wrap" },
  adminListItem: { display:"flex", alignItems:"center", padding:"8px 10px", borderBottom:`1px solid ${C.border}`, gap:8 },
  loadWrap: { display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", height:"100vh" },
  spinner: { width:32, height:32, border:"3px solid #e2e8f0", borderTopColor:C.primary, borderRadius:"50%", animation:"spin 1s linear infinite" },
};
