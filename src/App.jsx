import { useState } from "react";
import {
  LayoutDashboard, Users, Package, Send, Truck, CreditCard,
  BarChart2, Settings, Clock, MapPin, Lock, Link2, Shield,
  Building2, ChevronDown, Archive, AlertCircle, Check, X,
  Plus, FileText, Loader, ArrowLeft,
} from "lucide-react";

// ═══════════════════════════════════════════════════
// SEED DATA
// ═══════════════════════════════════════════════════

const SEED = () => ({
  customers: [
    { id:"CUST-001", name:"Dangote Cement",     contact:"Adamu Bello",  phone:"+234 802 345 6789", email:"adamu@dangote.com" },
    { id:"CUST-002", name:"BUA Foods Ltd",       contact:"Chioma Obi",   phone:"+234 803 456 7890", email:"chioma@buafoods.com" },
    { id:"CUST-003", name:"Flour Mills Nigeria", contact:"Emeka Okafor", phone:"+234 804 567 8901", email:"emeka@flourmills.com" },
  ],
  batches: [
    { id:"BAT-001", customerId:"CUST-001", product:"Cement Bags",       totalQty:200, availableQty:130, state:"IN_STORAGE", storageReqId:"STR-001", date:"2026-06-01" },
    { id:"BAT-002", customerId:"CUST-001", product:"Cement Bags",       totalQty:50,  availableQty:50,  state:"IN_STORAGE", storageReqId:"STR-002", date:"2026-06-10" },
    { id:"BAT-003", customerId:"CUST-002", product:"Rice (50kg)",       totalQty:100, availableQty:60,  state:"IN_STORAGE", storageReqId:"STR-003", date:"2026-06-05" },
    { id:"BAT-004", customerId:"CUST-002", product:"Cooking Oil (25L)", totalQty:80,  availableQty:0,   state:"RESERVED",   storageReqId:"STR-004", date:"2026-06-08" },
    { id:"BAT-005", customerId:"CUST-003", product:"Flour (50kg)",      totalQty:150, availableQty:0,   state:"IN_TRANSIT", storageReqId:"STR-005", date:"2026-06-03" },
  ],
  storageReqs: [
    { id:"STR-001", customerId:"CUST-001", product:"Cement Bags",       expectedQty:200, receivedQty:200, batchId:"BAT-001", status:"COMPLETED", date:"2026-06-01", paid:true },
    { id:"STR-002", customerId:"CUST-001", product:"Cement Bags",       expectedQty:50,  receivedQty:50,  batchId:"BAT-002", status:"COMPLETED", date:"2026-06-10", paid:true },
    { id:"STR-003", customerId:"CUST-002", product:"Rice (50kg)",       expectedQty:100, receivedQty:100, batchId:"BAT-003", status:"COMPLETED", date:"2026-06-05", paid:true },
    { id:"STR-004", customerId:"CUST-002", product:"Cooking Oil (25L)", expectedQty:80,  receivedQty:80,  batchId:"BAT-004", status:"COMPLETED", date:"2026-06-08", paid:true },
    { id:"STR-005", customerId:"CUST-003", product:"Flour (50kg)",      expectedQty:150, receivedQty:150, batchId:"BAT-005", status:"COMPLETED", date:"2026-06-03", paid:true },
  ],
  dispatchReqs: [
    { id:"DIS-001", customerId:"CUST-001", batchId:"BAT-001", product:"Cement Bags",       qty:50,  destination:"15 Bode Thomas St, Surulere",  status:"COMPLETED",  dispatcherId:"DISP-001", date:"2026-06-12", paid:true,  payOnDelivery:false },
    { id:"DIS-002", customerId:"CUST-001", batchId:"BAT-001", product:"Cement Bags",       qty:20,  destination:"7 Admiralty Way, Lekki",        status:"COMPLETED",  dispatcherId:"DISP-002", date:"2026-06-14", paid:true,  payOnDelivery:false },
    { id:"DIS-003", customerId:"CUST-002", batchId:"BAT-003", product:"Rice (50kg)",       qty:40,  destination:"22 Allen Ave, Ikeja",           status:"COMPLETED",  dispatcherId:"DISP-001", date:"2026-06-13", paid:true,  payOnDelivery:false },
    { id:"DIS-004", customerId:"CUST-002", batchId:"BAT-004", product:"Cooking Oil (25L)", qty:80,  destination:"45 Broad St, Lagos Island",     status:"RESERVED",   dispatcherId:"DISP-002", date:"2026-06-16", paid:true,  payOnDelivery:false },
    { id:"DIS-005", customerId:"CUST-003", batchId:"BAT-005", product:"Flour (50kg)",      qty:150, destination:"8 Warehouse Rd, Apapa",         status:"IN_TRANSIT", dispatcherId:"DISP-003", date:"2026-06-17", paid:false, payOnDelivery:true },
  ],
  payments: [
    { id:"PAY-001", reqId:"STR-001", customerId:"CUST-001", type:"Storage",  amount:45000, date:"2026-06-01", notes:"200 cement bags" },
    { id:"PAY-002", reqId:"STR-002", customerId:"CUST-001", type:"Storage",  amount:12000, date:"2026-06-10", notes:"" },
    { id:"PAY-003", reqId:"STR-003", customerId:"CUST-002", type:"Storage",  amount:30000, date:"2026-06-05", notes:"" },
    { id:"PAY-004", reqId:"STR-004", customerId:"CUST-002", type:"Storage",  amount:24000, date:"2026-06-08", notes:"" },
    { id:"PAY-005", reqId:"STR-005", customerId:"CUST-003", type:"Storage",  amount:52500, date:"2026-06-03", notes:"" },
    { id:"PAY-006", reqId:"DIS-001", customerId:"CUST-001", type:"Dispatch", amount:15000, date:"2026-06-12", notes:"" },
    { id:"PAY-007", reqId:"DIS-002", customerId:"CUST-001", type:"Dispatch", amount:8000,  date:"2026-06-14", notes:"" },
    { id:"PAY-008", reqId:"DIS-003", customerId:"CUST-002", type:"Dispatch", amount:18000, date:"2026-06-13", notes:"" },
    { id:"PAY-009", reqId:"DIS-004", customerId:"CUST-002", type:"Dispatch", amount:22000, date:"2026-06-16", notes:"" },
  ],
  dispatchers: [
    { id:"DISP-001", name:"Chukwuemeka Nwosu", phone:"+234 805 123 4567", vehicle:"Toyota Hiace Van",  plate:"LSD-481-AK", status:"available", initials:"CN", trips:47 },
    { id:"DISP-002", name:"Babatunde Adeyemi", phone:"+234 806 234 5678", vehicle:"Mercedes Sprinter", plate:"LSD-205-BT", status:"busy",      initials:"BA", trips:62 },
    { id:"DISP-003", name:"Segun Okonkwo",     phone:"+234 807 345 6789", vehicle:"Ford Transit",      plate:"LSD-763-SO", status:"busy",      initials:"SO", trips:38 },
  ],
  staff: [
    { id:"STAFF-001", name:"Amara Nwosu",  role:"inventory", phone:"+234 801 111 2222", initials:"AN" },
    { id:"STAFF-002", name:"Kemi Adebayo", role:"inventory", phone:"+234 801 222 3333", initials:"KA" },
    { id:"STAFF-003", name:"Tobi Okafor",  role:"logistics", phone:"+234 801 333 4444", initials:"TO" },
  ],
  admins: [
    { id:"ADMIN-001", name:"Femi Oladipo",  role:"owner", email:"femi@abcwarehouse.ng",  initials:"FO" },
    { id:"ADMIN-002", name:"Grace Adeleke", role:"admin", email:"grace@abcwarehouse.ng", initials:"GA" },
  ],
});

const CLEAN = () => ({
  customers:[], batches:[], storageReqs:[], dispatchReqs:[], payments:[],
  dispatchers:[], staff:[],
  admins:[
    { id:"ADMIN-001", name:"Femi Oladipo", role:"owner", email:"femi@abcwarehouse.ng", initials:"FO" },
  ],
});

// ═══════════════════════════════════════════════════
// CONSTANTS
// ═══════════════════════════════════════════════════

const ROLE_CFG = {
  admin:      { label:"Admin / Owner",   color:"#92400e", Icon:Shield,    user:"Femi Oladipo" },
  inventory:  { label:"Inventory Staff", color:"#166534", Icon:Package,   user:"Amara Nwosu" },
  logistics:  { label:"Logistics Staff", color:"#065f46", Icon:MapPin,    user:"Tobi Okafor" },
  dispatcher: { label:"Dispatcher",      color:"#5b21b6", Icon:Truck,     user:"Segun Okonkwo" },
  customer:   { label:"Customer Portal", color:"#1d4ed8", Icon:Building2, user:"BUA Foods Ltd" },
};

const ST = {
  IN_STORAGE: { c:"#166534", bg:"#dcfce7", t:"IN STORAGE" },
  RESERVED:   { c:"#92400e", bg:"#fef3c7", t:"RESERVED" },
  IN_TRANSIT: { c:"#1d4ed8", bg:"#dbeafe", t:"IN TRANSIT" },
  DELIVERED:  { c:"#5b21b6", bg:"#f5f3ff", t:"DELIVERED" },
  COMPLETED:  { c:"#065f46", bg:"#d1fae5", t:"COMPLETED" },
  OPEN:       { c:"#374151", bg:"#f3f4f6", t:"OPEN" },
  CANCELLED:  { c:"#991b1b", bg:"#fee2e2", t:"CANCELLED" },
  available:  { c:"#166534", bg:"#dcfce7", t:"AVAILABLE" },
  busy:       { c:"#92400e", bg:"#fef3c7", t:"BUSY" },
  Storage:    { c:"#0e7490", bg:"#cffafe", t:"STORAGE" },
  Dispatch:   { c:"#5b21b6", bg:"#f5f3ff", t:"DISPATCH" },
};

const SIDEBAR_NAV = {
  admin:[
    { p:"dashboard",     label:"Dashboard",         Icon:LayoutDashboard },
    { p:"customers",     label:"Customers",         Icon:Users },
    { p:"batches",       label:"Inventory / Batches", Icon:Package },
    { p:"storage-reqs",  label:"Storage Requests",  Icon:Archive },
    { p:"dispatch-reqs", label:"Dispatch Requests", Icon:Send },
    { p:"dispatchers",   label:"Dispatchers",       Icon:Truck },
    { p:"payments",      label:"Payment Logs",      Icon:CreditCard },
    { p:"reports",       label:"Reports",           Icon:BarChart2 },
    { p:"users",         label:"Users & Settings",  Icon:Settings },
  ],
  inventory:[
    { p:"dashboard",     label:"Dashboard",         Icon:LayoutDashboard },
    { p:"customers",     label:"Customers",         Icon:Users },
    { p:"batches",       label:"Batches",           Icon:Package },
    { p:"storage-reqs",  label:"Storage Requests",  Icon:Archive },
    { p:"dispatch-reqs", label:"Dispatch Requests", Icon:Send },
    { p:"payments",      label:"Payment Logs",      Icon:CreditCard },
  ],
  logistics:[
    { p:"dashboard",     label:"Dashboard",         Icon:LayoutDashboard },
    { p:"dispatch-reqs", label:"Dispatch Requests", Icon:Send },
    { p:"dispatchers",   label:"Dispatchers",       Icon:Truck },
  ],
  dispatcher:[
    { p:"dashboard",     label:"My Deliveries",     Icon:Truck },
    { p:"history",       label:"History",           Icon:Clock },
  ],
  customer:[
    { p:"dashboard",     label:"My Dashboard",      Icon:LayoutDashboard },
    { p:"my-inventory",  label:"My Inventory",      Icon:Package },
    { p:"my-deliveries", label:"Deliveries",        Icon:MapPin },
    { p:"my-payments",   label:"Payments",          Icon:CreditCard },
  ],
};

// ═══════════════════════════════════════════════════
// UTILS
// ═══════════════════════════════════════════════════

const nextId = (pfx, arr) => `${pfx}-${String(Math.max(0,...arr.map(i=>parseInt(i.id.split("-")[1])))+1).padStart(3,"0")}`;
const fmtM  = n => `\u20a6${Number(n).toLocaleString()}`;
const fmtD  = d => new Date(d).toLocaleDateString("en-NG",{day:"numeric",month:"short",year:"numeric"});
const cName = (data,id) => data.customers.find(c=>c.id===id)?.name||id;
const dName = (data,id) => data.dispatchers.find(d=>d.id===id)||null;
const bById = (data,id) => data.batches.find(b=>b.id===id);

// ═══════════════════════════════════════════════════
// SHARED UI
// ═══════════════════════════════════════════════════

const c = {
  card:   { background:"#fff", border:"1px solid #e5e7eb", borderRadius:"8px" },
  th:     { fontSize:"11px", fontWeight:700, color:"#9ca3af", textTransform:"uppercase", letterSpacing:"0.08em", padding:"10px 14px", borderBottom:"1px solid #f3f4f6", textAlign:"left", whiteSpace:"nowrap" },
  td:     { fontSize:"13px", color:"#374151", padding:"11px 14px", borderBottom:"1px solid #f3f4f6" },
};

function Badge({ state }) {
  const cfg = ST[state]||ST.OPEN;
  return <span style={{ fontSize:"11px", fontWeight:700, fontFamily:"monospace", color:cfg.c, background:cfg.bg, padding:"2px 8px", borderRadius:"4px", letterSpacing:"0.04em", whiteSpace:"nowrap" }}>{cfg.t}</span>;
}

function Btn({ children, onClick, bg="#f3f4f6", color="#374151", disabled, small, danger }) {
  const bc = danger?"#fee2e2":bg;
  const tc = danger?"#991b1b":color;
  return <button onClick={onClick} disabled={disabled} style={{ padding:small?"4px 10px":"7px 14px", background:disabled?"#f9fafb":bc, color:disabled?"#9ca3af":tc, border:`1px solid ${danger?"#fecaca":bc==="#f3f4f6"?"#e5e7eb":bc}`, borderRadius:"6px", fontSize:small?"11px":"12px", fontWeight:600, cursor:disabled?"not-allowed":"pointer", whiteSpace:"nowrap", display:"inline-flex", alignItems:"center", gap:"5px" }}>{children}</button>;
}

function Tag({ label, color="#374151" }) {
  return <span style={{ fontSize:"11px", fontWeight:600, color, background:color+"18", border:`1px solid ${color}30`, padding:"2px 7px", borderRadius:"4px", letterSpacing:"0.04em" }}>{label}</span>;
}

function Avatar({ initials, color="#374151", size=32 }) {
  return <div style={{ width:size, height:size, borderRadius:"50%", background:color+"15", border:`1.5px solid ${color}40`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:size*0.33, fontWeight:800, color, flexShrink:0 }}>{initials}</div>;
}

function SH({ children, action }) {
  return <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:"16px" }}>
    <h2 style={{ fontSize:"17px", fontWeight:700, letterSpacing:"-0.02em", color:"#111827" }}>{children}</h2>
    {action}
  </div>;
}

function Stat({ label, value, sub, color="#111827" }) {
  return <div style={{ ...c.card, padding:"16px 18px" }}>
    <div style={{ fontSize:"11px", fontWeight:700, color:"#9ca3af", textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:"8px" }}>{label}</div>
    <div style={{ fontSize:"28px", fontWeight:800, color, letterSpacing:"-0.03em", marginBottom:"2px" }}>{value}</div>
    {sub&&<div style={{ fontSize:"11px", color:"#9ca3af" }}>{sub}</div>}
  </div>;
}

function InfoRow({ label, value }) {
  return <div style={{ display:"flex", gap:"12px", padding:"9px 0", borderBottom:"1px solid #f3f4f6" }}>
    <div style={{ fontSize:"12px", fontWeight:600, color:"#9ca3af", minWidth:"140px", flexShrink:0 }}>{label}</div>
    <div style={{ fontSize:"13px", color:"#111827" }}>{value}</div>
  </div>;
}

function BackBtn({ onClick }) {
  return <button onClick={onClick} style={{ background:"none", border:"none", color:"#6b7280", cursor:"pointer", fontSize:"12px", marginBottom:"16px", display:"flex", alignItems:"center", gap:"4px", padding:0 }}>
    <ArrowLeft size={13}/> Back
  </button>;
}

function FieldLabel({ children }) {
  return <label style={{ display:"block", fontSize:"11px", fontWeight:700, color:"#6b7280", textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:"5px" }}>{children}</label>;
}

function TextInput({ label, value, onChange, type="text", placeholder }) {
  return <div style={{ marginBottom:"14px" }}>
    <FieldLabel>{label}</FieldLabel>
    <input type={type} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder}
      style={{ width:"100%", background:"#fff", border:"1px solid #e5e7eb", borderRadius:"6px", padding:"8px 10px", color:"#111827", fontSize:"14px", outline:"none", boxSizing:"border-box" }}/>
  </div>;
}

function SelectInput({ label, value, onChange, options }) {
  return <div style={{ marginBottom:"14px" }}>
    <FieldLabel>{label}</FieldLabel>
    <select value={value} onChange={e=>onChange(e.target.value)}
      style={{ width:"100%", background:"#fff", border:"1px solid #e5e7eb", borderRadius:"6px", padding:"8px 10px", color:"#111827", fontSize:"14px", outline:"none", cursor:"pointer" }}>
      <option value="">Select...</option>
      {options.map(o=><option key={o.v} value={o.v}>{o.l}</option>)}
    </select>
  </div>;
}

function FModal({ title, onClose, onSubmit, submitLabel="Confirm", children }) {
  return <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.35)", display:"flex", alignItems:"center", justifyContent:"center", zIndex:200 }}>
    <div style={{ background:"#fff", border:"1px solid #e5e7eb", borderRadius:"12px", padding:"24px", width:"460px", maxWidth:"calc(100vw - 32px)", maxHeight:"85vh", overflowY:"auto", boxShadow:"0 20px 48px rgba(0,0,0,0.12)" }}>
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:"20px" }}>
        <h3 style={{ fontSize:"15px", fontWeight:700, color:"#111827" }}>{title}</h3>
        <button onClick={onClose} style={{ background:"none", border:"none", color:"#9ca3af", cursor:"pointer", display:"flex" }}><X size={18}/></button>
      </div>
      {children}
      <div style={{ display:"flex", gap:"10px", marginTop:"20px", justifyContent:"flex-end" }}>
        <Btn onClick={onClose}>Cancel</Btn>
        <Btn onClick={onSubmit} bg="#166534" color="#fff">{submitLabel}</Btn>
      </div>
    </div>
  </div>;
}

function TRow({ row, cols, onClick }) {
  return <tr onClick={onClick} style={{ cursor:onClick?"pointer":"default" }}
    onMouseEnter={e=>{ if(onClick) e.currentTarget.style.background="#f9fafb"; }}
    onMouseLeave={e=>{ e.currentTarget.style.background="transparent"; }}>
    {cols.map(col=><td key={col.k} style={{ ...c.td, ...(col.sx||{}) }}>{col.r?col.r(row):row[col.k]}</td>)}
  </tr>;
}

function Table({ cols, rows, onRowClick, emptyMsg="No records found." }) {
  return <div style={{ ...c.card, overflow:"hidden" }}>
    <div style={{ overflowX:"auto" }}>
      <table style={{ width:"100%", borderCollapse:"collapse" }}>
        <thead><tr style={{ background:"#f9fafb" }}>{cols.map(col=><th key={col.k} style={c.th}>{col.l}</th>)}</tr></thead>
        <tbody>
          {rows.length===0
            ? <tr><td colSpan={cols.length} style={{ ...c.td, textAlign:"center", color:"#9ca3af", padding:"32px" }}>{emptyMsg}</td></tr>
            : rows.map((row,i)=><TRow key={i} row={row} cols={cols} onClick={onRowClick?()=>onRowClick(row):null}/>)
          }
        </tbody>
      </table>
    </div>
  </div>;
}

function Alert({ children, color="#166534" }) {
  return <div style={{ background:color+"12", border:`1px solid ${color}30`, borderRadius:"7px", padding:"10px 14px", fontSize:"12px", color, marginBottom:"14px", display:"flex", gap:"8px", alignItems:"flex-start" }}>
    <AlertCircle size={14} style={{ flexShrink:0, marginTop:"1px" }}/><span>{children}</span>
  </div>;
}

function DispatcherCard({ dispatcher }) {
  if(!dispatcher) return null;
  const avail = dispatcher.status==="available";
  return <div style={{ ...c.card, padding:"14px", border:`1px solid ${avail?"#bbf7d0":"#fde68a"}` }}>
    <div style={{ display:"flex", gap:"12px", alignItems:"flex-start" }}>
      <Avatar initials={dispatcher.initials} color={avail?"#166534":"#92400e"} size={40}/>
      <div style={{ flex:1 }}>
        <div style={{ fontSize:"13px", fontWeight:700, color:"#111827", marginBottom:"3px" }}>{dispatcher.name}</div>
        <Badge state={dispatcher.status}/>
        <div style={{ marginTop:"10px", display:"grid", gridTemplateColumns:"1fr 1fr", gap:"5px" }}>
          {[["Phone",dispatcher.phone],["Vehicle",dispatcher.vehicle],["Plate",dispatcher.plate],["Trips",`${dispatcher.trips} completed`]].map(([k,v])=>(
            <div key={k} style={{ fontSize:"11px" }}><span style={{ color:"#9ca3af" }}>{k}  </span><span style={{ color:"#374151" }}>{v}</span></div>
          ))}
        </div>
      </div>
    </div>
  </div>;
}

// ═══════════════════════════════════════════════════
// DASHBOARDS
// ═══════════════════════════════════════════════════

function AdminDashboard({ ctx }) {
  const { data, navigate } = ctx;
  const totalStored = data.batches.reduce((s,b)=>s+b.availableQty,0);
  const inTransit = data.dispatchReqs.filter(d=>d.status==="IN_TRANSIT").length;
  const reserved  = data.dispatchReqs.filter(d=>d.status==="RESERVED").length;
  const revenue   = data.payments.reduce((s,p)=>s+p.amount,0);
  return <div>
    <SH>Dashboard</SH>
    <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(148px,1fr))", gap:"10px", marginBottom:"24px" }}>
      <Stat label="Customers"     value={data.customers.length}/>
      <Stat label="Active Batches" value={data.batches.length}/>
      <Stat label="Units Stored"  value={totalStored}    color="#166534"/>
      <Stat label="In Transit"    value={inTransit}      color="#1d4ed8"/>
      <Stat label="Reserved"      value={reserved}       color="#92400e"/>
      <Stat label="Revenue Logged" value={fmtM(revenue)} color="#065f46" sub="all time"/>
    </div>
    <SH>Recent Dispatch Requests</SH>
    <Table onRowClick={r=>navigate("dispatch-req-detail",r.id)} cols={[
      { k:"id",l:"ID",sx:{fontFamily:"monospace",fontSize:"11px",fontWeight:600} },
      { k:"customerId",l:"Customer",r:r=>cName(data,r.customerId) },
      { k:"product",l:"Product" },
      { k:"qty",l:"Qty" },
      { k:"status",l:"Status",r:r=><Badge state={r.status}/> },
      { k:"dispatcherId",l:"Dispatcher",r:r=>{ const d=dName(data,r.dispatcherId); return d?d.name:<span style={{color:"#9ca3af"}}>Unassigned</span>; } },
    ]} rows={[...data.dispatchReqs].reverse().slice(0,5)}/>
  </div>;
}

function InventoryDashboard({ ctx }) {
  const { data, navigate } = ctx;
  const stored  = data.batches.filter(b=>b.state==="IN_STORAGE").length;
  const openSTR = data.storageReqs.filter(r=>r.status==="OPEN").length;
  const openDIS = data.dispatchReqs.filter(d=>["OPEN","RESERVED"].includes(d.status)).length;
  return <div>
    <SH>Inventory Dashboard</SH>
    <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(148px,1fr))", gap:"10px", marginBottom:"24px" }}>
      <Stat label="Batches in Storage" value={stored}  color="#166534"/>
      <Stat label="Open Storage Reqs"  value={openSTR} color="#92400e"/>
      <Stat label="Active Dispatch"    value={openDIS} color="#1d4ed8"/>
      <Stat label="Total Customers"    value={data.customers.length}/>
    </div>
    <SH>Pending Actions</SH>
    {openSTR===0&&openDIS===0
      ? <div style={{ ...c.card, padding:"24px", textAlign:"center", color:"#9ca3af", fontSize:"13px" }}>No pending actions.</div>
      : <Table onRowClick={r=>navigate(r.type==="Storage"?"storage-req-detail":"dispatch-req-detail",r.id)}
          cols={[
            { k:"id",l:"ID",sx:{fontFamily:"monospace",fontSize:"11px",fontWeight:600} },
            { k:"type",l:"Type",r:r=><Badge state={r.type}/> },
            { k:"customerId",l:"Customer",r:r=>cName(data,r.customerId) },
            { k:"status",l:"Status",r:r=><Badge state={r.status}/> },
          ]}
          rows={[
            ...data.storageReqs.filter(r=>r.status==="OPEN").map(r=>({...r,type:"Storage"})),
            ...data.dispatchReqs.filter(d=>d.status==="OPEN").map(d=>({...d,type:"Dispatch"})),
          ]}
        />
    }
  </div>;
}

function LogisticsDashboard({ ctx }) {
  const { data, navigate } = ctx;
  const reserved  = data.dispatchReqs.filter(d=>d.status==="RESERVED");
  const inTransit = data.dispatchReqs.filter(d=>d.status==="IN_TRANSIT");
  const avail     = data.dispatchers.filter(d=>d.status==="available").length;
  return <div>
    <SH>Logistics Dashboard</SH>
    <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(148px,1fr))", gap:"10px", marginBottom:"24px" }}>
      <Stat label="Awaiting Pickup" value={reserved.length}  color="#92400e"/>
      <Stat label="In Transit"      value={inTransit.length} color="#1d4ed8"/>
      <Stat label="Available Dispatchers" value={avail}      color="#166534"/>
    </div>
    {reserved.length>0&&<><SH>Needs Dispatcher</SH>
      <Table onRowClick={r=>navigate("dispatch-req-detail",r.id)} cols={[
        { k:"id",l:"ID",sx:{fontFamily:"monospace",fontSize:"11px",fontWeight:600} },
        { k:"customerId",l:"Customer",r:r=>cName(data,r.customerId) },
        { k:"product",l:"Product" },{ k:"qty",l:"Qty" },
        { k:"paid",l:"Payment",r:r=>r.paid?<Tag label="Paid" color="#166534"/>:<Tag label="Pending" color="#92400e"/> },
        { k:"dispatcherId",l:"Dispatcher",r:r=>{ const d=dName(data,r.dispatcherId); return d?d.name:<span style={{color:"#ef4444",fontSize:"11px",fontWeight:600}}>Unassigned</span>; } },
      ]} rows={reserved}/>
    </>}
    {inTransit.length>0&&<div style={{ marginTop:"20px" }}><SH>In Transit</SH>
      <Table cols={[
        { k:"id",l:"ID",sx:{fontFamily:"monospace",fontSize:"11px",fontWeight:600} },
        { k:"customerId",l:"Customer",r:r=>cName(data,r.customerId) },
        { k:"product",l:"Product" },{ k:"qty",l:"Qty" },
        { k:"destination",l:"Destination" },
        { k:"dispatcherId",l:"Dispatcher",r:r=>{ const d=dName(data,r.dispatcherId); return d?d.name:"—"; } },
      ]} rows={inTransit}/>
    </div>}
  </div>;
}

function DispatcherDashboard({ ctx }) {
  const { data } = ctx;
  const [podAmounts,setPodAmounts] = useState({});
  const me = data.dispatchers.find(d=>d.id==="DISP-003");
  const myActive = data.dispatchReqs.filter(d=>d.dispatcherId==="DISP-003"&&["RESERVED","IN_TRANSIT"].includes(d.status));

  const confirmPickup = (d) => {
    ctx.setData(prev=>({ ...prev,
      dispatchReqs:prev.dispatchReqs.map(x=>x.id===d.id?{...x,status:"IN_TRANSIT"}:x),
      dispatchers:prev.dispatchers.map(dd=>dd.id===me.id?{...dd,status:"busy"}:dd),
    }));
  };

  const confirmDelivery = (d) => {
    const isPOD = !!d.payOnDelivery;
    const amt = parseInt(podAmounts[d.id])||0;
    if(isPOD&&!amt){ alert("Enter the amount collected from the customer."); return; }
    const payId = isPOD?nextId("PAY",data.payments):null;
    ctx.setData(prev=>{
      const updBatches = prev.batches.map(b=>b.id===d.batchId?{...b,state:"DELIVERED",availableQty:0}:b);
      const updReqs    = prev.dispatchReqs.map(x=>x.id===d.id?{...x,status:"COMPLETED",paid:isPOD?true:x.paid}:x);
      const updDisp    = prev.dispatchers.map(dd=>dd.id===me.id?{...dd,status:"available",trips:dd.trips+1}:dd);
      const updPays    = isPOD?[...prev.payments,{ id:payId,reqId:d.id,customerId:d.customerId,type:"Dispatch",amount:amt,date:new Date().toISOString().split("T")[0],notes:"Pay on delivery" }]:prev.payments;
      return {...prev,batches:updBatches,dispatchReqs:updReqs,dispatchers:updDisp,payments:updPays};
    });
  };

  return <div>
    <div style={{ ...c.card, padding:"16px", marginBottom:"20px", display:"flex", gap:"14px", alignItems:"center" }}>
      <Avatar initials={me.initials} color="#5b21b6" size={44}/>
      <div>
        <div style={{ fontSize:"15px", fontWeight:700, color:"#111827" }}>{me.name}</div>
        <div style={{ fontSize:"11px", color:"#6b7280", marginTop:"2px" }}>{me.vehicle}  {me.plate}</div>
        <div style={{ marginTop:"6px" }}><Badge state={me.status}/></div>
      </div>
    </div>
    <SH>Active Assignments</SH>
    {myActive.length===0
      ? <Alert color="#166534">No active deliveries. You are all clear.</Alert>
      : myActive.map(d=>{
        const isPOD = !!d.payOnDelivery;
        return <div key={d.id} style={{ ...c.card, padding:"16px", marginBottom:"12px", borderLeft:`3px solid ${d.status==="IN_TRANSIT"?"#3b82f6":"#f59e0b"}` }}>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:"10px", flexWrap:"wrap", gap:"8px" }}>
            <div style={{ display:"flex", alignItems:"center", gap:"8px" }}>
              <span style={{ fontFamily:"monospace", fontSize:"12px", fontWeight:600, color:"#111827" }}>{d.id}</span>
              {isPOD&&<Tag label="Pay on Delivery" color="#92400e"/>}
            </div>
            <Badge state={d.status}/>
          </div>
          <div style={{ fontSize:"13px", fontWeight:600, color:"#111827", marginBottom:"3px" }}>{d.product}  {d.qty}</div>
          <div style={{ fontSize:"11px", color:"#6b7280", marginBottom:"3px" }}>{d.destination}</div>
          <div style={{ fontSize:"11px", color:"#9ca3af", marginBottom:"12px" }}>Customer: {cName(data,d.customerId)}</div>
          {d.status==="RESERVED"&&<Btn bg="#1d4ed8" color="#fff" onClick={()=>confirmPickup(d)}>Confirm Pickup</Btn>}
          {d.status==="IN_TRANSIT"&&<div>
            {isPOD&&<div style={{ marginBottom:"10px" }}>
              <FieldLabel>Amount collected from customer (NGN)</FieldLabel>
              <input type="number" placeholder="Enter amount" value={podAmounts[d.id]||""} onChange={e=>setPodAmounts(p=>({...p,[d.id]:e.target.value}))}
                style={{ width:"100%", background:"#fff", border:"1px solid #fde68a", borderRadius:"6px", padding:"8px 10px", color:"#111827", fontSize:"13px", outline:"none", boxSizing:"border-box" }}/>
              <div style={{ fontSize:"10px", color:"#9ca3af", marginTop:"4px" }}>Cash or transfer received at the door.</div>
            </div>}
            <Btn bg="#5b21b6" color="#fff" onClick={()=>confirmDelivery(d)}>
              {isPOD?"Confirm Delivery + Collect Payment":"Confirm Delivery"}
            </Btn>
          </div>}
        </div>;
      })
    }
    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:"10px", marginTop:"20px" }}>
      <Stat label="Completed Trips" value={me.trips} color="#166534"/>
      <Stat label="Active Jobs"     value={myActive.length} color="#1d4ed8"/>
      <Stat label="Status"          value={me.status==="available"?"Free":"On Job"} color={me.status==="available"?"#166534":"#92400e"}/>
    </div>
  </div>;
}

function CustomerDashboard({ ctx }) {
  const { data, navigate } = ctx;
  const myCust       = data.customers.find(c=>c.id==="CUST-002")||{ name:"BUA Foods Ltd", contact:"Chioma Obi", email:"chioma@buafoods.com" };
  const myBatches    = data.batches.filter(b=>b.customerId==="CUST-002");
  const totalUnits   = myBatches.reduce((s,b)=>s+b.availableQty,0);
  const activeDelivery = data.dispatchReqs.find(d=>d.customerId==="CUST-002"&&["RESERVED","IN_TRANSIT"].includes(d.status));
  const dispatcher   = activeDelivery?dName(data,activeDelivery.dispatcherId):null;
  return <div>
    <div style={{ ...c.card, padding:"16px", marginBottom:"20px", borderLeft:"3px solid #1d4ed8", display:"flex", gap:"14px", alignItems:"center" }}>
      <Avatar initials="BF" color="#1d4ed8" size={40}/>
      <div>
        <div style={{ fontSize:"15px", fontWeight:700, color:"#111827" }}>{myCust.name}</div>
        <div style={{ fontSize:"11px", color:"#6b7280" }}>{myCust.contact}  {myCust.email}</div>
      </div>
    </div>
    <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(140px,1fr))", gap:"10px", marginBottom:"24px" }}>
      <Stat label="Batches"         value={myBatches.length}/>
      <Stat label="Units Available" value={totalUnits}              color="#166534"/>
      <Stat label="Active Deliveries" value={activeDelivery?1:0}  color="#1d4ed8"/>
    </div>
    {activeDelivery&&dispatcher&&<><SH>Active Delivery</SH>
      <div style={{ ...c.card, padding:"16px", marginBottom:"24px", borderLeft:`3px solid ${activeDelivery.status==="IN_TRANSIT"?"#3b82f6":"#f59e0b"}` }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"10px" }}>
          <span style={{ fontFamily:"monospace", fontSize:"12px", fontWeight:600 }}>{activeDelivery.id}</span>
          <Badge state={activeDelivery.status}/>
        </div>
        <div style={{ fontSize:"13px", fontWeight:600, color:"#111827", marginBottom:"3px" }}>{activeDelivery.product}  {activeDelivery.qty} units</div>
        <div style={{ fontSize:"11px", color:"#6b7280", marginBottom:"14px" }}>{activeDelivery.destination}</div>
        <DispatcherCard dispatcher={dispatcher}/>
        <div style={{ marginTop:"12px" }}><Btn small onClick={()=>navigate("my-deliveries")}>View full tracking</Btn></div>
      </div>
    </>}
    <SH>My Inventory</SH>
    <Table cols={[
      { k:"id",l:"Batch",sx:{fontFamily:"monospace",fontSize:"11px",fontWeight:600} },
      { k:"product",l:"Product" },
      { k:"totalQty",l:"Total" },
      { k:"availableQty",l:"Available",r:r=><span style={{color:"#166534",fontWeight:700}}>{r.availableQty}</span> },
      { k:"state",l:"State",r:r=><Badge state={r.state}/> },
    ]} rows={myBatches} onRowClick={()=>navigate("my-inventory")}/>
  </div>;
}

// ═══════════════════════════════════════════════════
// CUSTOMERS
// ═══════════════════════════════════════════════════

function CustomerList({ ctx }) {
  const { data, navigate, role } = ctx;
  const [modal,setModal] = useState(false);
  const [form,setForm]   = useState({ name:"", contact:"", phone:"", email:"" });
  const addCust = () => {
    if(!form.name||!form.contact) return;
    ctx.setData(prev=>({ ...prev, customers:[...prev.customers,{ ...form, id:nextId("CUST",prev.customers) }] }));
    setForm({ name:"",contact:"",phone:"",email:"" }); setModal(false);
  };
  return <div>
    <SH action={["admin","inventory"].includes(role)&&<Btn bg="#166534" color="#fff" onClick={()=>setModal(true)}><Plus size={13}/>Add Customer</Btn>}>Customers</SH>
    <Table onRowClick={r=>navigate("customer-detail",r.id)} cols={[
      { k:"id",l:"ID",sx:{fontFamily:"monospace",fontSize:"11px",fontWeight:600} },
      { k:"name",l:"Company",sx:{fontWeight:600,color:"#111827"} },
      { k:"contact",l:"Contact" },
      { k:"phone",l:"Phone" },
      { k:"email",l:"Email" },
      { k:"id",l:"Batches",r:r=><span>{data.batches.filter(b=>b.customerId===r.id).length}</span> },
    ]} rows={data.customers}/>
    {modal&&<FModal title="Add Customer" onClose={()=>setModal(false)} onSubmit={addCust} submitLabel="Add Customer">
      <TextInput label="Company Name *" value={form.name} onChange={v=>setForm(f=>({...f,name:v}))}/>
      <TextInput label="Contact Person *" value={form.contact} onChange={v=>setForm(f=>({...f,contact:v}))}/>
      <TextInput label="Phone" value={form.phone} onChange={v=>setForm(f=>({...f,phone:v}))} placeholder="+234 800 000 0000"/>
      <TextInput label="Email" value={form.email} onChange={v=>setForm(f=>({...f,email:v}))} type="email"/>
    </FModal>}
  </div>;
}

function CustomerDetail({ ctx }) {
  const { data, navigate } = ctx;
  const cust = data.customers.find(c=>c.id===ctx.nav.id);
  if(!cust) return <div style={{color:"#9ca3af",padding:"24px"}}>Not found.</div>;
  const batches = data.batches.filter(b=>b.customerId===cust.id);
  const pays    = data.payments.filter(p=>p.customerId===cust.id);
  return <div>
    <BackBtn onClick={()=>navigate("customers")}/>
    <SH>{cust.name}</SH>
    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"16px", marginBottom:"24px" }}>
      <div style={{ ...c.card, padding:"16px" }}>
        <InfoRow label="Contact" value={cust.contact}/>
        <InfoRow label="Phone"   value={cust.phone}/>
        <InfoRow label="Email"   value={cust.email}/>
      </div>
      <div style={{ ...c.card, padding:"16px" }}>
        <InfoRow label="Active Batches"  value={batches.length}/>
        <InfoRow label="Storage Requests" value={data.storageReqs.filter(r=>r.customerId===cust.id).length}/>
        <InfoRow label="Dispatch Requests" value={data.dispatchReqs.filter(r=>r.customerId===cust.id).length}/>
        <InfoRow label="Total Paid"       value={fmtM(pays.reduce((s,p)=>s+p.amount,0))}/>
      </div>
    </div>
    <SH>Batch Groups</SH>
    <Table onRowClick={r=>navigate("batch-detail",r.id)} cols={[
      { k:"id",l:"Batch",sx:{fontFamily:"monospace",fontSize:"11px",fontWeight:600} },
      { k:"product",l:"Product" },
      { k:"totalQty",l:"Total" },
      { k:"availableQty",l:"Available" },
      { k:"state",l:"State",r:r=><Badge state={r.state}/> },
      { k:"date",l:"Date",r:r=>fmtD(r.date) },
    ]} rows={batches}/>
  </div>;
}

// ═══════════════════════════════════════════════════
// BATCHES
// ═══════════════════════════════════════════════════

function BatchList({ ctx }) {
  const { data, navigate } = ctx;
  return <div>
    <SH>Inventory / Batch Groups</SH>
    <Table onRowClick={r=>navigate("batch-detail",r.id)} cols={[
      { k:"id",l:"Batch ID",sx:{fontFamily:"monospace",fontSize:"11px",fontWeight:600} },
      { k:"customerId",l:"Customer",r:r=>cName(data,r.customerId) },
      { k:"product",l:"Product",sx:{fontWeight:600,color:"#111827"} },
      { k:"totalQty",l:"Total" },
      { k:"availableQty",l:"Available" },
      { k:"state",l:"State",r:r=><Badge state={r.state}/> },
      { k:"date",l:"Received",r:r=>fmtD(r.date) },
    ]} rows={data.batches}/>
  </div>;
}

function BatchDetail({ ctx }) {
  const { data, navigate } = ctx;
  const batch = bById(data,ctx.nav.id);
  if(!batch) return <div style={{color:"#9ca3af",padding:"24px"}}>Not found.</div>;
  const cust  = data.customers.find(c=>c.id===batch.customerId);
  const reqs  = data.dispatchReqs.filter(d=>d.batchId===batch.id);
  return <div>
    <BackBtn onClick={()=>navigate("batches")}/>
    <div style={{ display:"flex", alignItems:"center", gap:"10px", marginBottom:"20px" }}>
      <h2 style={{ fontSize:"17px", fontWeight:700, color:"#111827" }}>{batch.id}</h2>
      <Badge state={batch.state}/>
    </div>
    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"16px", marginBottom:"24px" }}>
      <div style={{ ...c.card, padding:"16px" }}>
        <InfoRow label="Customer"   value={cust?.name||batch.customerId}/>
        <InfoRow label="Product"    value={batch.product}/>
        <InfoRow label="Total Qty"  value={`${batch.totalQty} units`}/>
        <InfoRow label="Available"  value={<span style={{color:"#166534",fontWeight:700}}>{batch.availableQty} units</span>}/>
        <InfoRow label="Received"   value={fmtD(batch.date)}/>
        <InfoRow label="Storage Req" value={<span style={{fontFamily:"monospace"}}>{batch.storageReqId}</span>}/>
      </div>
      <div style={{ ...c.card, padding:"16px" }}>
        <div style={{ fontSize:"11px", fontWeight:700, color:"#9ca3af", textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:"12px" }}>Qty Breakdown</div>
        {[["Total Received",batch.totalQty,"#111827"],["Available Now",batch.availableQty,"#166534"],["Dispatched / Locked",batch.totalQty-batch.availableQty,"#6b7280"]].map(([label,val,color])=>(
          <div key={label} style={{ display:"flex", justifyContent:"space-between", padding:"8px 0", borderBottom:"1px solid #f3f4f6" }}>
            <span style={{ fontSize:"12px", color:"#6b7280" }}>{label}</span>
            <span style={{ fontSize:"14px", fontWeight:700, color }}>{val}</span>
          </div>
        ))}
      </div>
    </div>
    <SH>Related Dispatches</SH>
    <Table onRowClick={r=>navigate("dispatch-req-detail",r.id)} cols={[
      { k:"id",l:"ID",sx:{fontFamily:"monospace",fontSize:"11px",fontWeight:600} },
      { k:"qty",l:"Qty" },
      { k:"destination",l:"Destination" },
      { k:"status",l:"Status",r:r=><Badge state={r.status}/> },
      { k:"date",l:"Date",r:r=>fmtD(r.date) },
    ]} rows={reqs} emptyMsg="No dispatches for this batch."/>
  </div>;
}

// ═══════════════════════════════════════════════════
// STORAGE REQUESTS
// ═══════════════════════════════════════════════════

function StorageReqList({ ctx }) {
  const { data, navigate, role } = ctx;
  const [modal,setModal] = useState(false);
  const [form,setForm]   = useState({ customerId:"", product:"", expectedQty:"", date:new Date().toISOString().split("T")[0] });
  const submit = () => {
    if(!form.customerId||!form.product||!form.expectedQty) return;
    const id = nextId("STR",data.storageReqs);
    ctx.setData(prev=>({ ...prev, storageReqs:[...prev.storageReqs,{ id,...form, expectedQty:parseInt(form.expectedQty), receivedQty:0, batchId:null, status:"OPEN", paid:false }] }));
    setForm({ customerId:"",product:"",expectedQty:"",date:new Date().toISOString().split("T")[0] }); setModal(false);
  };
  const canCreate = ["admin","inventory"].includes(role);
  return <div>
    <SH action={canCreate&&<Btn bg="#166534" color="#fff" onClick={()=>setModal(true)}><Plus size={13}/>New Request</Btn>}>Storage Requests</SH>
    <Table onRowClick={r=>navigate("storage-req-detail",r.id)} cols={[
      { k:"id",l:"ID",sx:{fontFamily:"monospace",fontSize:"11px",fontWeight:600} },
      { k:"customerId",l:"Customer",r:r=>cName(data,r.customerId) },
      { k:"product",l:"Product" },
      { k:"expectedQty",l:"Expected" },
      { k:"receivedQty",l:"Received" },
      { k:"status",l:"Status",r:r=><Badge state={r.status}/> },
      { k:"paid",l:"Payment",r:r=>r.paid?<Tag label="Paid" color="#166534"/>:<Tag label="Pending" color="#92400e"/> },
      { k:"date",l:"Date",r:r=>fmtD(r.date) },
    ]} rows={data.storageReqs}/>
    {modal&&<FModal title="New Storage Request" onClose={()=>setModal(false)} onSubmit={submit} submitLabel="Create Request">
      <SelectInput label="Customer *" value={form.customerId} onChange={v=>setForm(f=>({...f,customerId:v}))} options={data.customers.map(c=>({v:c.id,l:c.name}))}/>
      <TextInput label="Product *" value={form.product} onChange={v=>setForm(f=>({...f,product:v}))} placeholder="e.g. Cement Bags"/>
      <TextInput label="Expected Quantity *" value={form.expectedQty} onChange={v=>setForm(f=>({...f,expectedQty:v}))} type="number"/>
      <TextInput label="Expected Date" value={form.date} onChange={v=>setForm(f=>({...f,date:v}))} type="date"/>
    </FModal>}
  </div>;
}

function StorageReqDetail({ ctx }) {
  const { data, navigate, role } = ctx;
  const [payModal,setPayModal] = useState(false);
  const [rcvModal,setRcvModal] = useState(false);
  const [payAmt,setPayAmt]     = useState("");
  const [rcvQty,setRcvQty]     = useState("");
  const req = data.storageReqs.find(r=>r.id===ctx.nav.id);
  if(!req) return <div style={{color:"#9ca3af",padding:"24px"}}>Not found.</div>;
  const canAct = ["admin","inventory"].includes(role);
  const batch  = req.batchId?bById(data,req.batchId):null;

  const logPayment = () => {
    const payId = nextId("PAY",data.payments);
    ctx.setData(prev=>({ ...prev,
      storageReqs:prev.storageReqs.map(r=>r.id===req.id?{...r,paid:true}:r),
      payments:[...prev.payments,{ id:payId, reqId:req.id, customerId:req.customerId, type:"Storage", amount:parseInt(payAmt)||0, date:new Date().toISOString().split("T")[0], notes:"" }],
    }));
    setPayModal(false); setPayAmt("");
  };

  const receiveGoods = () => {
    const qty   = parseInt(rcvQty)||0;
    const batId = nextId("BAT",data.batches);
    ctx.setData(prev=>({ ...prev,
      storageReqs:prev.storageReqs.map(r=>r.id===req.id?{...r,receivedQty:qty,status:"COMPLETED",batchId:batId}:r),
      batches:[...prev.batches,{ id:batId, customerId:req.customerId, product:req.product, totalQty:qty, availableQty:qty, state:"IN_STORAGE", storageReqId:req.id, date:new Date().toISOString().split("T")[0] }],
    }));
    setRcvModal(false);
  };

  return <div>
    <BackBtn onClick={()=>navigate("storage-reqs")}/>
    <div style={{ display:"flex", alignItems:"center", gap:"10px", marginBottom:"20px", flexWrap:"wrap" }}>
      <h2 style={{ fontSize:"17px", fontWeight:700, color:"#111827" }}>{req.id}</h2>
      <Badge state={req.status}/>
      {req.paid?<Tag label="Paid" color="#166534"/>:<Tag label="Payment Pending" color="#92400e"/>}
    </div>
    <div style={{ ...c.card, padding:"16px", marginBottom:"20px" }}>
      <InfoRow label="Customer"     value={cName(data,req.customerId)}/>
      <InfoRow label="Product"      value={req.product}/>
      <InfoRow label="Expected Qty" value={req.expectedQty}/>
      <InfoRow label="Received Qty" value={req.receivedQty||"—"}/>
      <InfoRow label="Batch"        value={batch?<span style={{fontFamily:"monospace",color:"#166534"}}>{batch.id}</span>:"—"}/>
      <InfoRow label="Date"         value={fmtD(req.date)}/>
    </div>
    {canAct&&req.status==="OPEN"&&<>
      {!req.paid&&<Alert color="#92400e">Log payment to unlock goods receiving.</Alert>}
      {req.paid&&<Alert color="#1d4ed8">Payment confirmed. Record the goods arrival to create the batch group.</Alert>}
      <div style={{ display:"flex", gap:"10px" }}>
        {!req.paid&&<Btn bg="#92400e" color="#fff" onClick={()=>setPayModal(true)}><Lock size={13}/>Log Payment</Btn>}
        {req.paid&&<Btn bg="#166534" color="#fff" onClick={()=>setRcvModal(true)}><Package size={13}/>Receive and Store Goods</Btn>}
      </div>
    </>}
    {payModal&&<FModal title="Log Payment" onClose={()=>setPayModal(false)} onSubmit={logPayment} submitLabel="Log Payment">
      <Alert color="#92400e">Payment gate. This must be logged before goods can be received.</Alert>
      <TextInput label="Amount (NGN) *" value={payAmt} onChange={setPayAmt} type="number"/>
    </FModal>}
    {rcvModal&&<FModal title="Receive and Store Goods" onClose={()=>setRcvModal(false)} onSubmit={receiveGoods} submitLabel="Confirm and Create Batch">
      <Alert>System will create a batch group and set state to IN_STORAGE.</Alert>
      <TextInput label="Actual Quantity Received *" value={rcvQty} onChange={setRcvQty} type="number" placeholder={String(req.expectedQty)}/>
    </FModal>}
  </div>;
}

// ═══════════════════════════════════════════════════
// DISPATCH REQUESTS
// ═══════════════════════════════════════════════════

function DispatchReqList({ ctx }) {
  const { data, navigate, role } = ctx;
  const [modal,setModal] = useState(false);
  const [form,setForm]   = useState({ customerId:"", batchId:"", qty:"", destination:"", payOnDelivery:false });
  const custBatches = form.customerId?data.batches.filter(b=>b.customerId===form.customerId&&b.state==="IN_STORAGE"&&b.availableQty>0):[];

  const submit = () => {
    if(!form.customerId||!form.batchId||!form.qty||!form.destination) return;
    const batch   = bById(data,form.batchId);
    const qty     = parseInt(form.qty);
    if(qty>batch.availableQty){ alert(`Only ${batch.availableQty} available.`); return; }
    const id      = nextId("DIS",data.dispatchReqs);
    const newAvail = batch.availableQty-qty;
    ctx.setData(prev=>({ ...prev,
      dispatchReqs:[...prev.dispatchReqs,{ id, customerId:form.customerId, batchId:form.batchId, product:batch.product, qty, destination:form.destination, status:"RESERVED", dispatcherId:null, date:new Date().toISOString().split("T")[0], paid:false, payOnDelivery:form.payOnDelivery }],
      batches:prev.batches.map(b=>b.id===form.batchId?{...b,availableQty:newAvail,state:newAvail===0?"RESERVED":"IN_STORAGE"}:b),
    }));
    setForm({ customerId:"",batchId:"",qty:"",destination:"",payOnDelivery:false }); setModal(false);
  };
  const canCreate = ["admin","inventory"].includes(role);
  const rows = role==="logistics"?data.dispatchReqs.filter(d=>["RESERVED","IN_TRANSIT"].includes(d.status)):data.dispatchReqs;
  return <div>
    <SH action={canCreate&&<Btn bg="#166534" color="#fff" onClick={()=>setModal(true)}><Plus size={13}/>New Request</Btn>}>Dispatch Requests</SH>
    <Table onRowClick={r=>navigate("dispatch-req-detail",r.id)} cols={[
      { k:"id",l:"ID",sx:{fontFamily:"monospace",fontSize:"11px",fontWeight:600} },
      { k:"customerId",l:"Customer",r:r=>cName(data,r.customerId) },
      { k:"product",l:"Product" },
      { k:"qty",l:"Qty" },
      { k:"destination",l:"Destination" },
      { k:"status",l:"Status",r:r=><Badge state={r.status}/> },
      { k:"paid",l:"Payment",r:r=>r.payOnDelivery?<Tag label="POD" color="#92400e"/>:r.paid?<Tag label="Paid" color="#166534"/>:<Tag label="Pending" color="#9ca3af"/> },
      { k:"dispatcherId",l:"Dispatcher",r:r=>{ const d=dName(data,r.dispatcherId); return d?d.name:<span style={{color:"#9ca3af",fontSize:"11px"}}>Unassigned</span>; } },
    ]} rows={rows}/>
    {modal&&<FModal title="New Dispatch Request" onClose={()=>setModal(false)} onSubmit={submit} submitLabel="Create and Reserve">
      <SelectInput label="Customer *" value={form.customerId} onChange={v=>setForm(f=>({...f,customerId:v,batchId:""}))} options={data.customers.map(c=>({v:c.id,l:c.name}))}/>
      {form.customerId&&<SelectInput label="Batch Group *" value={form.batchId} onChange={v=>setForm(f=>({...f,batchId:v}))} options={custBatches.map(b=>({v:b.id,l:`${b.id} – ${b.product} (${b.availableQty} avail)`}))}/>}
      {form.batchId&&<>
        <TextInput label="Quantity *" value={form.qty} onChange={v=>setForm(f=>({...f,qty:v}))} type="number"/>
        <TextInput label="Destination *" value={form.destination} onChange={v=>setForm(f=>({...f,destination:v}))} placeholder="Full address"/>
        <FieldLabel>Payment Terms</FieldLabel>
        <div style={{ display:"flex", gap:"8px" }}>
          {[{v:false,l:"Pay Before Dispatch"},{v:true,l:"Pay on Delivery"}].map(opt=>(
            <button key={String(opt.v)} onClick={()=>setForm(f=>({...f,payOnDelivery:opt.v}))}
              style={{ flex:1, padding:"8px", borderRadius:"6px", border:`1px solid ${form.payOnDelivery===opt.v?"#166534":"#e5e7eb"}`, background:form.payOnDelivery===opt.v?"#dcfce7":"#fff", color:form.payOnDelivery===opt.v?"#166534":"#6b7280", fontSize:"12px", fontWeight:600, cursor:"pointer" }}>
              {opt.l}
            </button>
          ))}
        </div>
        {form.payOnDelivery&&<div style={{ fontSize:"10px", color:"#92400e", marginTop:"6px" }}>Dispatcher collects payment at the door. No upfront payment needed.</div>}
      </>}
    </FModal>}
  </div>;
}

function DispatchReqDetail({ ctx }) {
  const { data, navigate, role } = ctx;
  const [payModal,setPayModal]     = useState(false);
  const [assignModal,setAssignModal] = useState(false);
  const [payAmt,setPayAmt]         = useState("");
  const [selDisp,setSelDisp]       = useState("");
  const req = data.dispatchReqs.find(r=>r.id===ctx.nav.id);
  if(!req) return <div style={{color:"#9ca3af",padding:"24px"}}>Not found.</div>;
  const dispatcher   = dName(data,req.dispatcherId);
  const allDisp      = data.dispatchers;
  const canInventory = ["admin","inventory"].includes(role);
  const canLogistics = ["admin","logistics"].includes(role);
  const pod          = !!req.payOnDelivery;
  const needsPayment = canInventory&&req.status==="RESERVED"&&!req.paid&&!pod;
  const canAssign    = canLogistics&&req.status==="RESERVED"&&(req.paid||pod);

  const logPayment = () => {
    const payId = nextId("PAY",data.payments);
    ctx.setData(prev=>({ ...prev,
      dispatchReqs:prev.dispatchReqs.map(r=>r.id===req.id?{...r,paid:true}:r),
      payments:[...prev.payments,{ id:payId, reqId:req.id, customerId:req.customerId, type:"Dispatch", amount:parseInt(payAmt)||0, date:new Date().toISOString().split("T")[0], notes:"" }],
    }));
    setPayModal(false); setPayAmt("");
  };

  const assignDispatcher = () => {
    if(!selDisp) return;
    const prev = req.dispatcherId;
    ctx.setData(d=>({ ...d,
      dispatchReqs:d.dispatchReqs.map(r=>r.id===req.id?{...r,dispatcherId:selDisp}:r),
      dispatchers:d.dispatchers.map(dd=>{ if(dd.id===selDisp) return {...dd,status:"busy"}; if(prev&&dd.id===prev) return {...dd,status:"available"}; return dd; }),
    }));
    setAssignModal(false); setSelDisp("");
  };

  const cancelReq = () => {
    if(req.status!=="RESERVED") return;
    ctx.setData(prev=>({ ...prev,
      dispatchReqs:prev.dispatchReqs.map(r=>r.id===req.id?{...r,status:"CANCELLED"}:r),
      batches:prev.batches.map(b=>b.id===req.batchId?{...b,availableQty:b.availableQty+req.qty,state:"IN_STORAGE"}:b),
      dispatchers:prev.dispatchers.map(d=>d.id===req.dispatcherId?{...d,status:"available"}:d),
    }));
  };

  const flowSteps = pod
    ? [{ l:"Created",done:true },{ l:"Auto-Reserved",done:true },{ l:"Dispatcher Assigned",done:!!req.dispatcherId },{ l:"In Transit",done:["IN_TRANSIT","COMPLETED"].includes(req.status) },{ l:"Delivered + Paid",done:req.status==="COMPLETED"&&req.paid }]
    : [{ l:"Created",done:true },{ l:"Auto-Reserved",done:true },{ l:"Payment Logged",done:req.paid },{ l:"Dispatcher Assigned",done:!!req.dispatcherId },{ l:"In Transit",done:["IN_TRANSIT","COMPLETED"].includes(req.status) },{ l:"Delivered",done:req.status==="COMPLETED" }];

  return <div>
    <BackBtn onClick={()=>navigate("dispatch-reqs")}/>
    <div style={{ display:"flex", alignItems:"center", gap:"10px", marginBottom:"20px", flexWrap:"wrap" }}>
      <h2 style={{ fontSize:"17px", fontWeight:700, color:"#111827" }}>{req.id}</h2>
      <Badge state={req.status}/>
      {pod&&<Tag label="Pay on Delivery" color="#92400e"/>}
      {req.paid?<Tag label="Paid" color="#166534"/>:<Tag label="Payment Pending" color={pod?"#92400e":"#9ca3af"}/>}
    </div>

    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"16px", marginBottom:"20px" }}>
      <div style={{ ...c.card, padding:"16px" }}>
        <InfoRow label="Customer"     value={cName(data,req.customerId)}/>
        <InfoRow label="Product"      value={req.product}/>
        <InfoRow label="Quantity"     value={`${req.qty} units`}/>
        <InfoRow label="Batch"        value={<span style={{fontFamily:"monospace"}}>{req.batchId}</span>}/>
        <InfoRow label="Destination"  value={req.destination}/>
        <InfoRow label="Payment"      value={pod?<Tag label="Pay on Delivery" color="#92400e"/>:<Tag label="Pay Before Dispatch" color="#166534"/>}/>
        <InfoRow label="Date"         value={fmtD(req.date)}/>
      </div>
      <div style={{ ...c.card, padding:"16px" }}>
        <div style={{ fontSize:"11px", fontWeight:700, color:"#9ca3af", textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:"12px" }}>Assigned Dispatcher</div>
        {dispatcher?<DispatcherCard dispatcher={dispatcher}/>:<div style={{ fontSize:"12px", color:"#9ca3af" }}>{needsPayment?"Log payment to unlock assignment.":"No dispatcher assigned yet."}</div>}
      </div>
    </div>

    <div style={{ ...c.card, padding:"16px", marginBottom:"20px" }}>
      <div style={{ fontSize:"11px", fontWeight:700, color:"#9ca3af", textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:"14px" }}>
        Flow Progress {pod&&<span style={{ marginLeft:"8px", fontSize:"9px", color:"#92400e", background:"#fef3c7", border:"1px solid #fde68a", borderRadius:"4px", padding:"1px 6px" }}>PAY ON DELIVERY</span>}
      </div>
      <div style={{ display:"flex", gap:"0", overflowX:"auto" }}>
        {flowSteps.map((step,i,arr)=>(
          <div key={step.l} style={{ display:"flex", alignItems:"center", flexShrink:0 }}>
            <div style={{ textAlign:"center" }}>
              <div style={{ width:24,height:24,borderRadius:"50%",background:step.done?"#166534":"#f3f4f6",border:`2px solid ${step.done?"#166534":"#e5e7eb"}`,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 4px",color:step.done?"#fff":"#9ca3af" }}>
                {step.done?<Check size={12}/>:""}
              </div>
              <div style={{ fontSize:"9px", color:step.done?"#166534":"#9ca3af", maxWidth:"68px", textAlign:"center", lineHeight:"1.3" }}>{step.l}</div>
            </div>
            {i<arr.length-1&&<div style={{ width:"24px",height:"2px",background:step.done?"#166534":"#e5e7eb",flexShrink:0,margin:"0 2px 14px" }}/>}
          </div>
        ))}
      </div>
    </div>

    {needsPayment&&<Alert color="#92400e">Payment must be logged before a dispatcher can be assigned. Goods are already reserved.</Alert>}
    {pod&&!req.dispatcherId&&req.status==="RESERVED"&&<Alert color="#065f46">Pay on delivery order. Assign dispatcher now. They will collect payment at the door.</Alert>}

    <div style={{ display:"flex", gap:"10px", flexWrap:"wrap" }}>
      {needsPayment&&<Btn bg="#92400e" color="#fff" onClick={()=>setPayModal(true)}><Lock size={13}/>Log Payment</Btn>}
      {canAssign&&<Btn bg="#065f46" color="#fff" onClick={()=>setAssignModal(true)}><Truck size={13}/>{req.dispatcherId?"Reassign Dispatcher":"Assign Dispatcher"}</Btn>}
      {canInventory&&req.status==="RESERVED"&&<Btn danger onClick={cancelReq}>Cancel Request</Btn>}
    </div>

    {payModal&&<FModal title="Log Payment" onClose={()=>setPayModal(false)} onSubmit={logPayment} submitLabel="Confirm Payment">
      <Alert color="#92400e">Payment gate. Goods are already reserved. Logging payment unlocks dispatcher assignment.</Alert>
      <TextInput label="Amount (NGN) *" value={payAmt} onChange={setPayAmt} type="number"/>
    </FModal>}

    {assignModal&&<FModal title="Assign Dispatcher" onClose={()=>setAssignModal(false)} onSubmit={assignDispatcher} submitLabel="Assign">
      <FieldLabel>Select Dispatcher</FieldLabel>
      <div style={{ display:"flex", flexDirection:"column", gap:"8px", marginBottom:"4px" }}>
        {allDisp.map(d=>(
          <div key={d.id} onClick={()=>setSelDisp(d.id)}
            style={{ display:"flex", alignItems:"center", gap:"12px", padding:"10px 12px", borderRadius:"8px", border:`1px solid ${selDisp===d.id?"#065f46":"#e5e7eb"}`, background:selDisp===d.id?"#d1fae5":"#fff", cursor:"pointer" }}>
            <Avatar initials={d.initials} color={d.status==="available"?"#166534":"#92400e"} size={32}/>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:"12px", fontWeight:600, color:"#111827" }}>{d.name}</div>
              <div style={{ fontSize:"10px", color:"#9ca3af" }}>{d.vehicle}  {d.plate}</div>
            </div>
            <Badge state={d.status}/>
            {req.dispatcherId===d.id&&<Tag label="Current" color="#065f46"/>}
          </div>
        ))}
        {selDisp&&data.dispatchers.find(d=>d.id===selDisp)?.status==="busy"&&<div style={{ fontSize:"10px", color:"#92400e" }}>This dispatcher is on another job. Assigning will override.</div>}
      </div>
    </FModal>}
  </div>;
}

// ═══════════════════════════════════════════════════
// DISPATCHERS
// ═══════════════════════════════════════════════════

function DispatcherList({ ctx }) {
  const { data, navigate } = ctx;
  return <div>
    <SH>Dispatchers</SH>
    <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(270px,1fr))", gap:"12px" }}>
      {data.dispatchers.map(d=>(
        <div key={d.id} onClick={()=>navigate("dispatcher-detail",d.id)} style={{ ...c.card, padding:"16px", cursor:"pointer", borderLeft:`3px solid ${d.status==="available"?"#166534":"#92400e"}` }}>
          <div style={{ display:"flex", gap:"12px", alignItems:"center", marginBottom:"10px" }}>
            <Avatar initials={d.initials} color={d.status==="available"?"#166534":"#92400e"} size={38}/>
            <div>
              <div style={{ fontSize:"13px", fontWeight:700, color:"#111827" }}>{d.name}</div>
              <div style={{ fontSize:"11px", color:"#6b7280" }}>{d.vehicle}</div>
            </div>
            <div style={{ marginLeft:"auto" }}><Badge state={d.status}/></div>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"4px" }}>
            <div style={{ fontSize:"11px", color:"#6b7280" }}>{d.phone}</div>
            <div style={{ fontSize:"11px", color:"#6b7280" }}>{d.plate}</div>
            <div style={{ fontSize:"11px", color:"#6b7280" }}>{d.trips} trips completed</div>
          </div>
        </div>
      ))}
    </div>
  </div>;
}

function DispatcherDetail({ ctx }) {
  const { data, navigate } = ctx;
  const disp = data.dispatchers.find(d=>d.id===ctx.nav.id);
  if(!disp) return <div style={{color:"#9ca3af",padding:"24px"}}>Not found.</div>;
  const myDeliveries = data.dispatchReqs.filter(d=>d.dispatcherId===disp.id);
  const active = myDeliveries.filter(d=>["RESERVED","IN_TRANSIT"].includes(d.status));
  return <div>
    <BackBtn onClick={()=>navigate("dispatchers")}/>
    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"16px", marginBottom:"24px" }}>
      <div style={{ ...c.card, padding:"18px" }}>
        <div style={{ display:"flex", gap:"14px", alignItems:"center", marginBottom:"16px" }}>
          <Avatar initials={disp.initials} color={disp.status==="available"?"#166534":"#92400e"} size={44}/>
          <div>
            <div style={{ fontSize:"15px", fontWeight:700, color:"#111827" }}>{disp.name}</div>
            <div style={{ marginTop:"4px" }}><Badge state={disp.status}/></div>
          </div>
        </div>
        <InfoRow label="Phone"   value={disp.phone}/>
        <InfoRow label="Vehicle" value={disp.vehicle}/>
        <InfoRow label="Plate"   value={disp.plate}/>
        <InfoRow label="Completed Trips" value={<span style={{color:"#166534",fontWeight:700}}>{disp.trips}</span>}/>
        <InfoRow label="Active Jobs" value={active.length}/>
      </div>
      <div style={{ ...c.card, padding:"16px" }}>
        <div style={{ fontSize:"11px", fontWeight:700, color:"#9ca3af", textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:"10px" }}>Active Assignment</div>
        {active.length===0?<div style={{ fontSize:"12px", color:"#9ca3af" }}>No active deliveries.</div>
          :active.map(d=><div key={d.id}>
            <div style={{ fontSize:"12px", fontWeight:600, color:"#111827" }}>{d.id} — {d.product}</div>
            <div style={{ fontSize:"11px", color:"#6b7280", marginTop:"3px" }}>{d.destination}</div>
            <div style={{ marginTop:"5px" }}><Badge state={d.status}/></div>
          </div>)
        }
      </div>
    </div>
    <SH>Delivery History</SH>
    <Table cols={[
      { k:"id",l:"ID",sx:{fontFamily:"monospace",fontSize:"11px",fontWeight:600} },
      { k:"customerId",l:"Customer",r:r=>cName(data,r.customerId) },
      { k:"product",l:"Product" },{ k:"qty",l:"Qty" },
      { k:"destination",l:"Destination" },
      { k:"status",l:"Status",r:r=><Badge state={r.status}/> },
      { k:"date",l:"Date",r:r=>fmtD(r.date) },
    ]} rows={myDeliveries}/>
  </div>;
}

// ═══════════════════════════════════════════════════
// PAYMENTS
// ═══════════════════════════════════════════════════

function PaymentList({ ctx }) {
  const { data } = ctx;
  const total    = data.payments.reduce((s,p)=>s+p.amount,0);
  const storage  = data.payments.filter(p=>p.type==="Storage").reduce((s,p)=>s+p.amount,0);
  const dispatch = data.payments.filter(p=>p.type==="Dispatch").reduce((s,p)=>s+p.amount,0);
  return <div>
    <SH>Payment Logs</SH>
    <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(160px,1fr))", gap:"10px", marginBottom:"24px" }}>
      <Stat label="Total Logged"  value={fmtM(total)}    color="#166534"/>
      <Stat label="Storage"       value={fmtM(storage)}  color="#065f46"/>
      <Stat label="Dispatch"      value={fmtM(dispatch)} color="#5b21b6"/>
      <Stat label="Records"       value={data.payments.length}/>
    </div>
    <Table cols={[
      { k:"id",l:"Payment ID",sx:{fontFamily:"monospace",fontSize:"11px",fontWeight:600} },
      { k:"reqId",l:"Request",sx:{fontFamily:"monospace",fontSize:"11px"} },
      { k:"customerId",l:"Customer",r:r=>cName(data,r.customerId) },
      { k:"type",l:"Type",r:r=><Badge state={r.type}/> },
      { k:"amount",l:"Amount",r:r=><span style={{color:"#166534",fontWeight:700}}>{fmtM(r.amount)}</span> },
      { k:"date",l:"Date",r:r=>fmtD(r.date) },
      { k:"notes",l:"Notes",sx:{color:"#9ca3af"} },
    ]} rows={[...data.payments].reverse()}/>
  </div>;
}

// ═══════════════════════════════════════════════════
// REPORTS
// ═══════════════════════════════════════════════════

function Reports({ ctx }) {
  const { data } = ctx;
  const byMonth  = {};
  data.payments.forEach(p=>{ const m=p.date.slice(0,7); byMonth[m]=(byMonth[m]||0)+p.amount; });
  const maxAmt   = Math.max(...Object.values(byMonth),1);
  return <div>
    <SH>Reports</SH>
    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"16px", marginBottom:"24px" }}>
      <div style={{ ...c.card, padding:"16px" }}>
        <div style={{ fontSize:"11px", fontWeight:700, color:"#9ca3af", textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:"12px" }}>Inventory</div>
        {[["Total Batches",data.batches.length,"#111827"],["IN_STORAGE",data.batches.filter(b=>b.state==="IN_STORAGE").length,"#166534"],["RESERVED",data.batches.filter(b=>b.state==="RESERVED").length,"#92400e"],["IN_TRANSIT",data.batches.filter(b=>b.state==="IN_TRANSIT").length,"#1d4ed8"],["DELIVERED",data.batches.filter(b=>b.state==="DELIVERED").length,"#5b21b6"]].map(([l,v,col])=>(
          <div key={l} style={{ display:"flex", justifyContent:"space-between", padding:"8px 0", borderBottom:"1px solid #f3f4f6" }}>
            <span style={{ fontSize:"12px", color:"#6b7280" }}>{l}</span>
            <span style={{ fontSize:"14px", fontWeight:700, color:col }}>{v}</span>
          </div>
        ))}
      </div>
      <div style={{ ...c.card, padding:"16px" }}>
        <div style={{ fontSize:"11px", fontWeight:700, color:"#9ca3af", textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:"12px" }}>Dispatch</div>
        {[["Total",data.dispatchReqs.length,"#111827"],["COMPLETED",data.dispatchReqs.filter(d=>d.status==="COMPLETED").length,"#166534"],["IN_TRANSIT",data.dispatchReqs.filter(d=>d.status==="IN_TRANSIT").length,"#1d4ed8"],["RESERVED",data.dispatchReqs.filter(d=>d.status==="RESERVED").length,"#92400e"],["CANCELLED",data.dispatchReqs.filter(d=>d.status==="CANCELLED").length,"#991b1b"]].map(([l,v,col])=>(
          <div key={l} style={{ display:"flex", justifyContent:"space-between", padding:"8px 0", borderBottom:"1px solid #f3f4f6" }}>
            <span style={{ fontSize:"12px", color:"#6b7280" }}>{l}</span>
            <span style={{ fontSize:"14px", fontWeight:700, color:col }}>{v}</span>
          </div>
        ))}
      </div>
    </div>
    <SH>Revenue by Month</SH>
    <div style={{ ...c.card, padding:"16px" }}>
      {Object.keys(byMonth).length===0?<div style={{ textAlign:"center", color:"#9ca3af", fontSize:"13px", padding:"16px" }}>No payment data.</div>
        :Object.entries(byMonth).map(([month,amt])=>(
        <div key={month} style={{ display:"flex", alignItems:"center", gap:"12px", padding:"10px 0", borderBottom:"1px solid #f3f4f6" }}>
          <div style={{ fontSize:"12px", color:"#374151", minWidth:"72px", fontFamily:"monospace" }}>{month}</div>
          <div style={{ flex:1, background:"#f3f4f6", borderRadius:"4px", overflow:"hidden", height:"8px" }}>
            <div style={{ height:"100%", background:"#166534", width:`${Math.round((amt/maxAmt)*100)}%`, borderRadius:"4px" }}/>
          </div>
          <div style={{ fontSize:"12px", fontWeight:700, color:"#166534", minWidth:"90px", textAlign:"right" }}>{fmtM(amt)}</div>
        </div>
      ))}
    </div>
  </div>;
}

// ═══════════════════════════════════════════════════
// USERS
// ═══════════════════════════════════════════════════

function UsersPage({ ctx }) {
  const { data, setData } = ctx;
  const [modal,setModal] = useState(null);
  const [sf,setSf] = useState({ name:"", role:"inventory", phone:"" });
  const [df,setDf] = useState({ name:"", phone:"", vehicle:"", plate:"" });
  const [af,setAf] = useState({ name:"", email:"" });

  const mk = (name) => name.trim().split(/\s+/).map(w=>w[0]||"").join("").toUpperCase().slice(0,2)||"?";

  const row = (style={}) => ({ display:"flex", alignItems:"center", gap:"12px", padding:"11px 16px", borderBottom:"1px solid #f3f4f6", ...style });
  const box = { border:"1px solid #e5e7eb", borderRadius:"8px", marginBottom:"14px", overflow:"hidden", background:"#fff" };
  const hdr = { display:"flex", alignItems:"center", justifyContent:"space-between", padding:"10px 16px", background:"#fafafa", borderBottom:"1px solid #f3f4f6" };
  const empty = { padding:"20px 16px", textAlign:"center", color:"#9ca3af", fontSize:"12px" };
  const addBtn = (label, fn) => (
    <button onClick={fn} style={{ display:"inline-flex", alignItems:"center", gap:"4px", padding:"4px 10px", background:"#fff", border:"1px solid #e5e7eb", borderRadius:"6px", fontSize:"11px", fontWeight:600, color:"#374151", cursor:"pointer" }}>
      + {label}
    </button>
  );
  const remBtn = (fn) => (
    <button onClick={fn} style={{ padding:"3px 10px", background:"none", border:"1px solid #fecaca", borderRadius:"5px", color:"#991b1b", fontSize:"11px", fontWeight:600, cursor:"pointer", flexShrink:0 }}>Remove</button>
  );
  const pill = (label, color) => (
    <span style={{ fontSize:"10px", fontWeight:600, color, background:color+"18", border:`1px solid ${color}30`, padding:"2px 7px", borderRadius:"4px", flexShrink:0 }}>{label}</span>
  );

  const inv = data.staff.filter(s=>s.role==="inventory");
  const lgs = data.staff.filter(s=>s.role==="logistics");

  return (
    <div>
      <div style={{ fontSize:"17px", fontWeight:700, color:"#111827", marginBottom:"16px" }}>Users and Settings</div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:"10px", marginBottom:"20px" }}>
        {[["Admins",data.admins.length,"#111827"],["Inventory",inv.length,"#166534"],["Logistics",lgs.length,"#065f46"],["Dispatchers",data.dispatchers.length,"#5b21b6"]].map(([l,v,col])=>(
          <div key={l} style={{ background:"#fff", border:"1px solid #e5e7eb", borderRadius:"8px", padding:"14px 16px" }}>
            <div style={{ fontSize:"10px", fontWeight:700, color:"#9ca3af", textTransform:"uppercase", letterSpacing:".08em", marginBottom:"6px" }}>{l}</div>
            <div style={{ fontSize:"24px", fontWeight:800, color:col }}>{v}</div>
          </div>
        ))}
      </div>

      {/* Admins */}
      <div style={box}>
        <div style={hdr}>
          <span style={{ fontSize:"13px", fontWeight:700, color:"#111827" }}>Admins</span>
          {addBtn("Add Admin", ()=>setModal("admin"))}
        </div>
        {data.admins.length===0
          ? <div style={empty}>No admins yet.</div>
          : data.admins.map(a=>(
            <div key={a.id} style={row()}>
              <div style={{ width:32, height:32, borderRadius:"50%", background:"#f3f4f6", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"11px", fontWeight:700, color:"#374151", flexShrink:0 }}>{a.initials||"?"}</div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:"13px", fontWeight:600, color:"#111827" }}>{a.name}</div>
                <div style={{ fontSize:"11px", color:"#9ca3af" }}>{a.email}</div>
              </div>
              {pill(a.role==="owner"?"Owner":"Admin", a.role==="owner"?"#92400e":"#374151")}
              {a.role!=="owner" && remBtn(()=>setData(p=>({...p,admins:p.admins.filter(x=>x.id!==a.id)})))}
            </div>
          ))
        }
      </div>

      {/* Inventory Staff */}
      <div style={box}>
        <div style={hdr}>
          <span style={{ fontSize:"13px", fontWeight:700, color:"#111827" }}>Inventory Staff</span>
          {addBtn("Add", ()=>{ setSf(f=>({...f,role:"inventory"})); setModal("staff"); })}
        </div>
        {inv.length===0
          ? <div style={empty}>No inventory staff. They receive goods, create batches, log payments.</div>
          : inv.map(s=>(
            <div key={s.id} style={row()}>
              <div style={{ width:32, height:32, borderRadius:"50%", background:"#dcfce7", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"11px", fontWeight:700, color:"#166534", flexShrink:0 }}>{s.initials||"?"}</div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:"13px", fontWeight:600, color:"#111827" }}>{s.name}</div>
                {s.phone && <div style={{ fontSize:"11px", color:"#9ca3af" }}>{s.phone}</div>}
              </div>
              {remBtn(()=>setData(p=>({...p,staff:p.staff.filter(x=>x.id!==s.id)})))}
            </div>
          ))
        }
      </div>

      {/* Logistics Staff */}
      <div style={box}>
        <div style={hdr}>
          <span style={{ fontSize:"13px", fontWeight:700, color:"#111827" }}>Logistics Staff</span>
          {addBtn("Add", ()=>{ setSf(f=>({...f,role:"logistics"})); setModal("staff"); })}
        </div>
        {lgs.length===0
          ? <div style={empty}>No logistics staff. They assign dispatchers and manage deliveries.</div>
          : lgs.map(s=>(
            <div key={s.id} style={row()}>
              <div style={{ width:32, height:32, borderRadius:"50%", background:"#d1fae5", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"11px", fontWeight:700, color:"#065f46", flexShrink:0 }}>{s.initials||"?"}</div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:"13px", fontWeight:600, color:"#111827" }}>{s.name}</div>
                {s.phone && <div style={{ fontSize:"11px", color:"#9ca3af" }}>{s.phone}</div>}
              </div>
              {remBtn(()=>setData(p=>({...p,staff:p.staff.filter(x=>x.id!==s.id)})))}
            </div>
          ))
        }
      </div>

      {/* Dispatchers */}
      <div style={box}>
        <div style={hdr}>
          <span style={{ fontSize:"13px", fontWeight:700, color:"#111827" }}>Dispatchers</span>
          {addBtn("Add Dispatcher", ()=>setModal("dispatcher"))}
        </div>
        {data.dispatchers.length===0
          ? <div style={empty}>No dispatchers. They pick up goods, deliver, and collect payment on delivery.</div>
          : data.dispatchers.map(d=>(
            <div key={d.id} style={row()}>
              <div style={{ width:32, height:32, borderRadius:"50%", background:"#f5f3ff", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"11px", fontWeight:700, color:"#5b21b6", flexShrink:0 }}>{d.initials||"?"}</div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:"13px", fontWeight:600, color:"#111827" }}>{d.name}</div>
                <div style={{ fontSize:"11px", color:"#9ca3af" }}>{d.vehicle} · {d.plate}</div>
                {d.phone && <div style={{ fontSize:"11px", color:"#9ca3af" }}>{d.phone}</div>}
              </div>
              <span style={{ fontSize:"9px", fontWeight:700, color:d.status==="available"?"#166534":"#92400e", background:d.status==="available"?"#dcfce7":"#fef3c7", padding:"2px 7px", borderRadius:"4px", flexShrink:0, marginRight:"6px" }}>{d.status.toUpperCase()}</span>
              {remBtn(()=>setData(p=>({...p,dispatchers:p.dispatchers.filter(x=>x.id!==d.id)})))}
            </div>
          ))
        }
      </div>

      {/* Modals */}
      {modal==="staff" && (
        <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.3)", display:"flex", alignItems:"center", justifyContent:"center", zIndex:200 }}>
          <div style={{ background:"#fff", borderRadius:"10px", padding:"24px", width:"420px", boxShadow:"0 8px 24px rgba(0,0,0,0.1)" }}>
            <div style={{ fontSize:"15px", fontWeight:700, color:"#111827", marginBottom:"18px" }}>Add {sf.role==="inventory"?"Inventory":"Logistics"} Staff</div>
            <div style={{ marginBottom:"12px" }}>
              <div style={{ fontSize:"10px", fontWeight:700, color:"#6b7280", textTransform:"uppercase", letterSpacing:".08em", marginBottom:"5px" }}>Full Name *</div>
              <input value={sf.name} onChange={e=>setSf(f=>({...f,name:e.target.value}))} style={{ width:"100%", padding:"8px 10px", border:"1px solid #e5e7eb", borderRadius:"6px", fontSize:"13px", outline:"none", boxSizing:"border-box" }}/>
            </div>
            <div style={{ marginBottom:"12px" }}>
              <div style={{ fontSize:"10px", fontWeight:700, color:"#6b7280", textTransform:"uppercase", letterSpacing:".08em", marginBottom:"5px" }}>Department</div>
              <div style={{ display:"flex", gap:"8px" }}>
                {["inventory","logistics"].map(r=>(
                  <button key={r} onClick={()=>setSf(f=>({...f,role:r}))} style={{ flex:1, padding:"8px", borderRadius:"6px", border:`1px solid ${sf.role===r?"#166534":"#e5e7eb"}`, background:sf.role===r?"#dcfce7":"#fff", color:sf.role===r?"#166534":"#6b7280", fontSize:"12px", fontWeight:600, cursor:"pointer", textTransform:"capitalize" }}>{r}</button>
                ))}
              </div>
            </div>
            <div style={{ marginBottom:"18px" }}>
              <div style={{ fontSize:"10px", fontWeight:700, color:"#6b7280", textTransform:"uppercase", letterSpacing:".08em", marginBottom:"5px" }}>Phone</div>
              <input value={sf.phone} onChange={e=>setSf(f=>({...f,phone:e.target.value}))} placeholder="+234 800 000 0000" style={{ width:"100%", padding:"8px 10px", border:"1px solid #e5e7eb", borderRadius:"6px", fontSize:"13px", outline:"none", boxSizing:"border-box" }}/>
            </div>
            <div style={{ display:"flex", gap:"10px", justifyContent:"flex-end" }}>
              <button onClick={()=>setModal(null)} style={{ padding:"7px 16px", background:"#f3f4f6", border:"1px solid #e5e7eb", borderRadius:"6px", fontSize:"12px", fontWeight:600, cursor:"pointer" }}>Cancel</button>
              <button onClick={()=>{ if(!sf.name.trim()) return; setData(p=>({...p,staff:[...p.staff,{ id:nextId("STAFF",p.staff), name:sf.name.trim(), role:sf.role, phone:sf.phone, initials:mk(sf.name) }]})); setSf({ name:"", role:"inventory", phone:"" }); setModal(null); }} style={{ padding:"7px 16px", background:"#166534", border:"none", borderRadius:"6px", fontSize:"12px", fontWeight:600, color:"#fff", cursor:"pointer" }}>Add</button>
            </div>
          </div>
        </div>
      )}

      {modal==="dispatcher" && (
        <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.3)", display:"flex", alignItems:"center", justifyContent:"center", zIndex:200 }}>
          <div style={{ background:"#fff", borderRadius:"10px", padding:"24px", width:"420px", boxShadow:"0 8px 24px rgba(0,0,0,0.1)" }}>
            <div style={{ fontSize:"15px", fontWeight:700, color:"#111827", marginBottom:"18px" }}>Add Dispatcher</div>
            {[["Full Name *","name","text",""],["Phone","phone","text","+234 800 000 0000"],["Vehicle *","vehicle","text","e.g. Toyota Hiace Van"],["Plate Number *","plate","text","e.g. LSD-001-AK"]].map(([label,key,type,ph])=>(
              <div key={key} style={{ marginBottom:"12px" }}>
                <div style={{ fontSize:"10px", fontWeight:700, color:"#6b7280", textTransform:"uppercase", letterSpacing:".08em", marginBottom:"5px" }}>{label}</div>
                <input type={type} value={df[key]} placeholder={ph} onChange={e=>setDf(f=>({...f,[key]:e.target.value}))} style={{ width:"100%", padding:"8px 10px", border:"1px solid #e5e7eb", borderRadius:"6px", fontSize:"13px", outline:"none", boxSizing:"border-box" }}/>
              </div>
            ))}
            <div style={{ display:"flex", gap:"10px", justifyContent:"flex-end", marginTop:"6px" }}>
              <button onClick={()=>setModal(null)} style={{ padding:"7px 16px", background:"#f3f4f6", border:"1px solid #e5e7eb", borderRadius:"6px", fontSize:"12px", fontWeight:600, cursor:"pointer" }}>Cancel</button>
              <button onClick={()=>{ if(!df.name.trim()||!df.vehicle.trim()||!df.plate.trim()) return; setData(p=>({...p,dispatchers:[...p.dispatchers,{ id:nextId("DISP",p.dispatchers), name:df.name.trim(), phone:df.phone, vehicle:df.vehicle.trim(), plate:df.plate.trim(), status:"available", initials:mk(df.name), trips:0 }]})); setDf({ name:"", phone:"", vehicle:"", plate:"" }); setModal(null); }} style={{ padding:"7px 16px", background:"#166534", border:"none", borderRadius:"6px", fontSize:"12px", fontWeight:600, color:"#fff", cursor:"pointer" }}>Add</button>
            </div>
          </div>
        </div>
      )}

      {modal==="admin" && (
        <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.3)", display:"flex", alignItems:"center", justifyContent:"center", zIndex:200 }}>
          <div style={{ background:"#fff", borderRadius:"10px", padding:"24px", width:"420px", boxShadow:"0 8px 24px rgba(0,0,0,0.1)" }}>
            <div style={{ fontSize:"15px", fontWeight:700, color:"#111827", marginBottom:"18px" }}>Add Admin</div>
            <div style={{ marginBottom:"12px" }}>
              <div style={{ fontSize:"10px", fontWeight:700, color:"#6b7280", textTransform:"uppercase", letterSpacing:".08em", marginBottom:"5px" }}>Full Name *</div>
              <input value={af.name} onChange={e=>setAf(f=>({...f,name:e.target.value}))} style={{ width:"100%", padding:"8px 10px", border:"1px solid #e5e7eb", borderRadius:"6px", fontSize:"13px", outline:"none", boxSizing:"border-box" }}/>
            </div>
            <div style={{ marginBottom:"18px" }}>
              <div style={{ fontSize:"10px", fontWeight:700, color:"#6b7280", textTransform:"uppercase", letterSpacing:".08em", marginBottom:"5px" }}>Email *</div>
              <input type="email" value={af.email} onChange={e=>setAf(f=>({...f,email:e.target.value}))} style={{ width:"100%", padding:"8px 10px", border:"1px solid #e5e7eb", borderRadius:"6px", fontSize:"13px", outline:"none", boxSizing:"border-box" }}/>
            </div>
            <div style={{ display:"flex", gap:"10px", justifyContent:"flex-end" }}>
              <button onClick={()=>setModal(null)} style={{ padding:"7px 16px", background:"#f3f4f6", border:"1px solid #e5e7eb", borderRadius:"6px", fontSize:"12px", fontWeight:600, cursor:"pointer" }}>Cancel</button>
              <button onClick={()=>{ if(!af.name.trim()||!af.email.trim()) return; setData(p=>({...p,admins:[...p.admins,{ id:nextId("ADMIN",p.admins), name:af.name.trim(), email:af.email.trim(), role:"admin", initials:mk(af.name) }]})); setAf({ name:"", email:"" }); setModal(null); }} style={{ padding:"7px 16px", background:"#166534", border:"none", borderRadius:"6px", fontSize:"12px", fontWeight:600, color:"#fff", cursor:"pointer" }}>Add</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


// ═══════════════════════════════════════════════════
// DISPATCHER HISTORY
// ═══════════════════════════════════════════════════

function DispatcherHistory({ ctx }) {
  const { data } = ctx;
  const history = data.dispatchReqs.filter(d=>d.dispatcherId==="DISP-003"&&d.status==="COMPLETED");
  return <div>
    <SH>Delivery History</SH>
    {history.length===0?<Alert color="#6b7280">No completed deliveries yet.</Alert>
      :<Table cols={[
        { k:"id",l:"ID",sx:{fontFamily:"monospace",fontSize:"11px",fontWeight:600} },
        { k:"customerId",l:"Customer",r:r=>cName(data,r.customerId) },
        { k:"product",l:"Product" },{ k:"qty",l:"Qty" },
        { k:"destination",l:"Destination" },
        { k:"date",l:"Date",r:r=>fmtD(r.date) },
      ]} rows={history}/>
    }
  </div>;
}

// ═══════════════════════════════════════════════════
// CUSTOMER PORTAL
// ═══════════════════════════════════════════════════

function MyInventory({ ctx }) {
  const { data } = ctx;
  const myBatches = data.batches.filter(b=>b.customerId==="CUST-002");
  const total     = myBatches.reduce((s,b)=>s+b.availableQty,0);
  return <div>
    <SH>My Inventory</SH>
    <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(148px,1fr))", gap:"10px", marginBottom:"24px" }}>
      <Stat label="Batch Groups"   value={myBatches.length}/>
      <Stat label="Units Available" value={total} color="#166534"/>
      <Stat label="Reserved"       value={myBatches.filter(b=>b.state==="RESERVED").reduce((s,b)=>s+b.totalQty,0)} color="#92400e"/>
      <Stat label="In Transit"     value={myBatches.filter(b=>b.state==="IN_TRANSIT").reduce((s,b)=>s+b.totalQty,0)} color="#1d4ed8"/>
    </div>
    <Table cols={[
      { k:"id",l:"Batch",sx:{fontFamily:"monospace",fontSize:"11px",fontWeight:600} },
      { k:"product",l:"Product",sx:{fontWeight:600,color:"#111827"} },
      { k:"totalQty",l:"Total" },
      { k:"availableQty",l:"Available",r:r=><span style={{color:"#166534",fontWeight:700}}>{r.availableQty}</span> },
      { k:"state",l:"State",r:r=><Badge state={r.state}/> },
      { k:"date",l:"Date In",r:r=>fmtD(r.date) },
    ]} rows={myBatches}/>
  </div>;
}

function MyDeliveries({ ctx }) {
  const { data } = ctx;
  const myReqs = data.dispatchReqs.filter(d=>d.customerId==="CUST-002");
  const active = myReqs.filter(d=>["RESERVED","IN_TRANSIT"].includes(d.status));
  return <div>
    <SH>Deliveries and Tracking</SH>
    {active.map(req=>{
      const dispatcher = dName(data,req.dispatcherId);
      return <div key={req.id} style={{ ...c.card, padding:"20px", marginBottom:"20px", borderLeft:`3px solid ${req.status==="IN_TRANSIT"?"#3b82f6":"#f59e0b"}` }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:"12px", flexWrap:"wrap", gap:"8px" }}>
          <div style={{ display:"flex", gap:"8px", alignItems:"center" }}>
            <span style={{ fontFamily:"monospace", fontSize:"12px", fontWeight:600, color:"#111827" }}>{req.id}</span>
            <Badge state={req.status}/>
          </div>
          <span style={{ fontSize:"11px", color:"#9ca3af" }}>{fmtD(req.date)}</span>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"12px", marginBottom:"16px" }}>
          <div>
            <div style={{ fontSize:"10px", fontWeight:700, color:"#9ca3af", textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:"3px" }}>Product</div>
            <div style={{ fontSize:"13px", fontWeight:600, color:"#111827" }}>{req.product}  {req.qty}</div>
          </div>
          <div>
            <div style={{ fontSize:"10px", fontWeight:700, color:"#9ca3af", textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:"3px" }}>Destination</div>
            <div style={{ fontSize:"13px", color:"#374151" }}>{req.destination}</div>
          </div>
        </div>
        <div style={{ borderTop:"1px solid #f3f4f6", paddingTop:"14px" }}>
          <div style={{ fontSize:"10px", fontWeight:700, color:"#9ca3af", textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:"10px" }}>Your Dispatcher</div>
          {dispatcher?<DispatcherCard dispatcher={dispatcher}/>:<div style={{ fontSize:"12px", color:"#9ca3af" }}>Dispatcher not yet assigned.</div>}
        </div>
        {req.status==="IN_TRANSIT"&&<div style={{ marginTop:"12px", fontSize:"12px", color:"#1d4ed8" }}>Your goods are currently in transit.</div>}
        {req.status==="RESERVED"&&<div style={{ marginTop:"12px", fontSize:"12px", color:"#92400e" }}>Your goods are reserved and awaiting pickup.</div>}
      </div>;
    })}
    <SH>All Requests</SH>
    <Table cols={[
      { k:"id",l:"ID",sx:{fontFamily:"monospace",fontSize:"11px",fontWeight:600} },
      { k:"product",l:"Product" },{ k:"qty",l:"Qty" },
      { k:"destination",l:"Destination" },
      { k:"status",l:"Status",r:r=><Badge state={r.status}/> },
      { k:"date",l:"Date",r:r=>fmtD(r.date) },
    ]} rows={myReqs}/>
  </div>;
}

function MyPayments({ ctx }) {
  const { data } = ctx;
  const myPays = data.payments.filter(p=>p.customerId==="CUST-002");
  const total  = myPays.reduce((s,p)=>s+p.amount,0);
  return <div>
    <SH>Payment History</SH>
    <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(148px,1fr))", gap:"10px", marginBottom:"24px" }}>
      <Stat label="Total Paid"  value={fmtM(total)} color="#166534"/>
      <Stat label="Storage"     value={fmtM(myPays.filter(p=>p.type==="Storage").reduce((s,p)=>s+p.amount,0))} color="#065f46"/>
      <Stat label="Dispatch"    value={fmtM(myPays.filter(p=>p.type==="Dispatch").reduce((s,p)=>s+p.amount,0))} color="#5b21b6"/>
    </div>
    <Table cols={[
      { k:"id",l:"Payment ID",sx:{fontFamily:"monospace",fontSize:"11px",fontWeight:600} },
      { k:"reqId",l:"Request",sx:{fontFamily:"monospace",fontSize:"11px"} },
      { k:"type",l:"Type",r:r=><Badge state={r.type}/> },
      { k:"amount",l:"Amount",r:r=><span style={{color:"#166534",fontWeight:700}}>{fmtM(r.amount)}</span> },
      { k:"date",l:"Date",r:r=>fmtD(r.date) },
    ]} rows={[...myPays].reverse()}/>
  </div>;
}

// ═══════════════════════════════════════════════════
// ROUTER
// ═══════════════════════════════════════════════════

function renderPage(ctx) {
  switch(ctx.nav.page) {
    case "dashboard":
      if(ctx.role==="admin")      return <AdminDashboard ctx={ctx}/>;
      if(ctx.role==="inventory")  return <InventoryDashboard ctx={ctx}/>;
      if(ctx.role==="logistics")  return <LogisticsDashboard ctx={ctx}/>;
      if(ctx.role==="dispatcher") return <DispatcherDashboard ctx={ctx}/>;
      if(ctx.role==="customer")   return <CustomerDashboard ctx={ctx}/>;
      return null;
    case "customers":           return <CustomerList ctx={ctx}/>;
    case "customer-detail":     return <CustomerDetail ctx={ctx}/>;
    case "batches":             return <BatchList ctx={ctx}/>;
    case "batch-detail":        return <BatchDetail ctx={ctx}/>;
    case "storage-reqs":        return <StorageReqList ctx={ctx}/>;
    case "storage-req-detail":  return <StorageReqDetail ctx={ctx}/>;
    case "dispatch-reqs":       return <DispatchReqList ctx={ctx}/>;
    case "dispatch-req-detail": return <DispatchReqDetail ctx={ctx}/>;
    case "dispatchers":         return <DispatcherList ctx={ctx}/>;
    case "dispatcher-detail":   return <DispatcherDetail ctx={ctx}/>;
    case "payments":            return <PaymentList ctx={ctx}/>;
    case "reports":             return <Reports ctx={ctx}/>;
    case "users":               return <UsersPage ctx={ctx}/>;
    case "history":             return <DispatcherHistory ctx={ctx}/>;
    case "my-inventory":        return <MyInventory ctx={ctx}/>;
    case "my-deliveries":       return <MyDeliveries ctx={ctx}/>;
    case "my-payments":         return <MyPayments ctx={ctx}/>;
    default: return <div style={{ color:"#9ca3af", padding:"24px" }}>Page not found.</div>;
  }
}

// ═══════════════════════════════════════════════════
// LAYOUT
// ═══════════════════════════════════════════════════

function Sidebar({ role, nav, navigate }) {
  const rc    = ROLE_CFG[role];
  const items = SIDEBAR_NAV[role]||[];
  return <div style={{ width:"210px", flexShrink:0, background:"#fff", borderRight:"1px solid #e5e7eb", display:"flex", flexDirection:"column", height:"100%", overflowY:"auto" }}>
    <div style={{ padding:"16px 14px 10px" }}>
      <div style={{ fontSize:"10px", fontWeight:700, color:rc.color+"88", textTransform:"uppercase", letterSpacing:"0.1em", marginBottom:"4px" }}>ABC Warehouse</div>
      <div style={{ fontSize:"12px", fontWeight:700, color:rc.color, display:"flex", alignItems:"center", gap:"6px" }}>
        <rc.Icon size={14}/> {rc.label}
      </div>
    </div>
    <div style={{ padding:"4px 8px", flex:1 }}>
      {items.map(item=>{
        const active = nav.page===item.p;
        return <button key={item.p} onClick={()=>navigate(item.p)} style={{
          width:"100%", textAlign:"left", padding:"7px 10px", borderRadius:"6px", border:"none", cursor:"pointer",
          background:active?rc.color+"15":"transparent", color:active?rc.color:"#6b7280",
          fontSize:"13px", fontWeight:active?600:400, display:"flex", alignItems:"center", gap:"8px", marginBottom:"1px",
        }}>
          <item.Icon size={13} style={{ flexShrink:0 }}/> {item.label}
        </button>;
      })}
    </div>
    <div style={{ padding:"10px 14px 14px", borderTop:"1px solid #f3f4f6" }}>
      <div style={{ fontSize:"10px", color:"#9ca3af" }}>Logged in as</div>
      <div style={{ fontSize:"11px", fontWeight:600, color:"#374151", marginTop:"2px" }}>{rc.user}</div>
    </div>
  </div>;
}

function Header({ role, setRole, mode, onModeChange, savedStates, onSave, onLoadState }) {
  const [open,setOpen]       = useState(false);
  const [statesOpen,setStatesOpen] = useState(false);
  const RoleIcon  = ROLE_CFG[role].Icon;
  const roleColor = ROLE_CFG[role].color;
  const roleLabel = ROLE_CFG[role].label;
  return <div style={{ height:"52px", background:"#fff", borderBottom:"1px solid #e5e7eb", display:"flex", alignItems:"center", justifyContent:"space-between", padding:"0 20px", flexShrink:0, position:"relative", zIndex:50 }}>
    <div style={{ display:"flex", alignItems:"center", gap:"10px" }}>
      <div style={{ fontSize:"13px", fontWeight:800, color:"#111827", letterSpacing:"-0.01em" }}>ABC Warehouse</div>
      <span style={{ fontSize:"10px", color:"#d1d5db", fontFamily:"monospace" }}>WMS v1.0</span>
    </div>
    <div style={{ display:"flex", alignItems:"center", gap:"8px" }}>

      {/* Demo / Clean toggle */}
      <div style={{ display:"flex", background:"#f3f4f6", borderRadius:"7px", padding:"3px", gap:"2px" }}>
        {["demo","clean"].map(m=>(
          <button key={m} onClick={()=>onModeChange(m)} style={{
            padding:"4px 12px", border:"none", cursor:"pointer", fontSize:"11px", fontWeight:600,
            borderRadius:"5px",
            background:mode===m&&m==="demo"?"#fff":mode===m&&m==="clean"?"#fff":"transparent",
            color:mode==="demo"&&m==="demo"?"#111827":mode==="clean"&&m==="clean"?"#111827":"#9ca3af",
            boxShadow:mode===m?"0 1px 3px rgba(0,0,0,0.08)":"none",
          }}>
            {m==="demo"?"Demo Data":"Clean Slate"}
          </button>
        ))}
      </div>

      {/* Save state button */}
      <button onClick={onSave} style={{ padding:"5px 12px", background:"#f9fafb", border:"1px solid #e5e7eb", borderRadius:"6px", fontSize:"11px", fontWeight:600, color:"#374151", cursor:"pointer" }}>
        Save State
      </button>

      {/* Load saved state */}
      {savedStates.length>0&&<div style={{ position:"relative" }}>
        <button onClick={()=>setStatesOpen(o=>!o)} style={{ padding:"5px 12px", background:"#f9fafb", border:"1px solid #e5e7eb", borderRadius:"6px", fontSize:"11px", fontWeight:600, color:"#374151", cursor:"pointer", display:"flex", alignItems:"center", gap:"5px" }}>
          Saved ({savedStates.length}) <ChevronDown size={11} color="#9ca3af"/>
        </button>
        {statesOpen&&<div style={{ position:"absolute", right:0, top:"calc(100% + 5px)", background:"#fff", border:"1px solid #e5e7eb", borderRadius:"8px", overflow:"hidden", minWidth:"180px", zIndex:100, boxShadow:"0 4px 12px rgba(0,0,0,0.08)" }}>
          <div style={{ padding:"6px 12px 4px", fontSize:"9px", fontWeight:700, color:"#9ca3af", textTransform:"uppercase", letterSpacing:"0.1em" }}>Load state</div>
          {savedStates.map(s=>(
            <button key={s.name} onClick={()=>{ onLoadState(s); setStatesOpen(false); }} style={{ width:"100%", textAlign:"left", padding:"8px 14px", background:"transparent", border:"none", cursor:"pointer", fontSize:"12px", color:"#374151", fontWeight:500 }}>
              {s.name}
            </button>
          ))}
        </div>}
      </div>}

      {/* Role switcher */}
      <div style={{ position:"relative" }}>
        <button onClick={()=>setOpen(o=>!o)} style={{ display:"flex", alignItems:"center", gap:"7px", background:"#f9fafb", border:"1px solid #e5e7eb", borderRadius:"7px", padding:"5px 12px", cursor:"pointer" }}>
          <RoleIcon size={13} color={roleColor}/>
          <span style={{ fontSize:"11px", fontWeight:600, color:roleColor }}>{roleLabel}</span>
          <ChevronDown size={11} color="#9ca3af"/>
        </button>
        {open&&<div style={{ position:"absolute", right:0, top:"calc(100% + 6px)", background:"#fff", border:"1px solid #e5e7eb", borderRadius:"10px", overflow:"hidden", minWidth:"200px", zIndex:100, boxShadow:"0 8px 24px rgba(0,0,0,0.1)" }}>
          <div style={{ padding:"8px 12px 5px", fontSize:"9px", fontWeight:700, color:"#9ca3af", textTransform:"uppercase", letterSpacing:"0.1em" }}>Switch Role</div>
          {Object.entries(ROLE_CFG).map(([r,cfg])=>(
            <button key={r} onClick={()=>{ setRole(r); setOpen(false); }} style={{ width:"100%", textAlign:"left", padding:"9px 14px", background:role===r?cfg.color+"10":"transparent", border:"none", cursor:"pointer", display:"flex", alignItems:"center", gap:"10px" }}>
              <cfg.Icon size={14} color={cfg.color}/>
              <div>
                <div style={{ fontSize:"12px", fontWeight:role===r?700:400, color:role===r?cfg.color:"#374151" }}>{cfg.label}</div>
                <div style={{ fontSize:"10px", color:"#9ca3af" }}>{cfg.user}</div>
              </div>
            </button>
          ))}
        </div>}
      </div>
    </div>
  </div>;
}

// ═══════════════════════════════════════════════════
// APP ROOT
// ═══════════════════════════════════════════════════

export default function WMSApp() {
  const [data,setData]           = useState(SEED());
  const [mode,setMode]           = useState("demo");
  const [role,setRole]           = useState("admin");
  const [nav,setNav]             = useState({ page:"dashboard", id:null });
  const [savedStates,setSavedStates] = useState([]);
  const [savePrompt,setSavePrompt]   = useState(false);
  const [saveName,setSaveName]       = useState("");

  const navigate = (page,id=null) => setNav({ page,id });
  const handleRoleChange = (r) => { setRole(r); setNav({ page:"dashboard",id:null }); };
  const handleModeChange = (m) => { setMode(m); setData(m==="demo"?SEED():CLEAN()); setNav({ page:"dashboard",id:null }); };

  const saveCurrentState = () => {
    if(!saveName.trim()) return;
    setSavedStates(prev=>[...prev.filter(s=>s.name!==saveName.trim()), { name:saveName.trim(), data:JSON.parse(JSON.stringify(data)) }]);
    setSavePrompt(false); setSaveName("");
  };

  const loadState = (saved) => {
    setData(JSON.parse(JSON.stringify(saved.data)));
    setMode("saved");
    setNav({ page:"dashboard", id:null });
  };

  const ctx = { data, setData, role, nav, navigate };

  return (
    <div style={{ display:"flex", flexDirection:"column", height:"100vh", background:"#f9fafb", color:"#111827", fontFamily:"-apple-system,BlinkMacSystemFont,'Segoe UI',system-ui,sans-serif", overflow:"hidden" }}>
      <Header role={role} setRole={handleRoleChange} mode={mode} onModeChange={handleModeChange}
        savedStates={savedStates} onSave={()=>setSavePrompt(true)} onLoadState={loadState}/>
      <div style={{ display:"flex", flex:1, overflow:"hidden" }}>
        <Sidebar role={role} nav={nav} navigate={navigate}/>
        <main style={{ flex:1, overflowY:"auto", padding:"24px", maxWidth:"1100px" }}>
          {renderPage(ctx)}
        </main>
      </div>
      {savePrompt&&<div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.35)", display:"flex", alignItems:"center", justifyContent:"center", zIndex:300 }}>
        <div style={{ background:"#fff", border:"1px solid #e5e7eb", borderRadius:"10px", padding:"24px", width:"360px", boxShadow:"0 8px 24px rgba(0,0,0,0.1)" }}>
          <div style={{ fontSize:"15px", fontWeight:700, color:"#111827", marginBottom:"16px" }}>Save current state</div>
          <TextInput label="State name" value={saveName} onChange={setSaveName} placeholder="e.g. After storage demo"/>
          <div style={{ display:"flex", gap:"10px", justifyContent:"flex-end", marginTop:"8px" }}>
            <Btn onClick={()=>{ setSavePrompt(false); setSaveName(""); }}>Cancel</Btn>
            <Btn bg="#166534" color="#fff" onClick={saveCurrentState}>Save</Btn>
          </div>
        </div>
      </div>}
    </div>
  );
}
