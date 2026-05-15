// Lightweight in-memory + localStorage demo data store.
import { useEffect, useState } from "react";

export interface Party {
  id: string;
  name: string;
  phone: string;
  address: string;
  balance: number; // positive = party owes us
}

export interface LedgerEntry {
  id: string;
  partyId: string;
  date: string;
  description: string;
  debit: number;
  credit: number;
}

export interface Order {
  id: string;
  partyId: string;
  date: string;
  item: string;
  qty: number;
  amount: number;
  status: "Paid" | "Pending";
}

export interface Payment {
  id: string;
  partyId: string;
  date: string;
  amount: number;
  method: string;
  note: string;
}

interface DB {
  parties: Party[];
  orders: Order[];
  ledger: LedgerEntry[];
  payments: Payment[];
}

const KEY = "ans_db_v1";

function uid() {
  return Math.random().toString(36).slice(2, 10);
}

function seed(): DB {
  const p1: Party = { id: uid(), name: "Rahul Electronics", phone: "+91 98765 43210", address: "MG Road, Kochi", balance: 18500 };
  const p2: Party = { id: uid(), name: "Sharma Home Store", phone: "+91 91234 56789", address: "Anna Nagar, Chennai", balance: 0 };
  const p3: Party = { id: uid(), name: "Lakshmi Appliances", phone: "+91 99887 76655", address: "Banjara Hills, Hyderabad", balance: 7200 };
  const p4: Party = { id: uid(), name: "City Mart", phone: "+91 90000 11122", address: "Brigade Road, Bengaluru", balance: -2500 };

  const orders: Order[] = [
    { id: uid(), partyId: p1.id, date: "2026-05-10", item: "Inverter AC 1.5T", qty: 2, amount: 84000, status: "Pending" },
    { id: uid(), partyId: p2.id, date: "2026-05-11", item: "Washing Machine 7kg", qty: 1, amount: 28500, status: "Paid" },
    { id: uid(), partyId: p3.id, date: "2026-05-12", item: "Refrigerator 253L", qty: 1, amount: 32000, status: "Pending" },
    { id: uid(), partyId: p4.id, date: "2026-05-13", item: "Microwave Oven", qty: 3, amount: 21000, status: "Paid" },
  ];

  const ledger: LedgerEntry[] = [
    { id: uid(), partyId: p1.id, date: "2026-05-10", description: "Invoice #INV-1001", debit: 84000, credit: 0 },
    { id: uid(), partyId: p1.id, date: "2026-05-12", description: "Payment received", debit: 0, credit: 65500 },
    { id: uid(), partyId: p2.id, date: "2026-05-11", description: "Invoice #INV-1002", debit: 28500, credit: 0 },
    { id: uid(), partyId: p2.id, date: "2026-05-11", description: "Payment received (full)", debit: 0, credit: 28500 },
    { id: uid(), partyId: p3.id, date: "2026-05-12", description: "Invoice #INV-1003", debit: 32000, credit: 0 },
    { id: uid(), partyId: p3.id, date: "2026-05-14", description: "Partial payment", debit: 0, credit: 24800 },
  ];

  const payments: Payment[] = [
    { id: uid(), partyId: p1.id, date: "2026-05-12", amount: 65500, method: "Bank Transfer", note: "Against INV-1001" },
    { id: uid(), partyId: p2.id, date: "2026-05-11", amount: 28500, method: "UPI", note: "Full payment" },
    { id: uid(), partyId: p3.id, date: "2026-05-14", amount: 24800, method: "Cash", note: "Partial" },
  ];

  return { parties: [p1, p2, p3, p4], orders, ledger, payments };
}

function load(): DB {
  if (typeof window === "undefined") return { parties: [], orders: [], ledger: [], payments: [] };
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  const s = seed();
  localStorage.setItem(KEY, JSON.stringify(s));
  return s;
}

const listeners = new Set<() => void>();
let cache: DB | null = null;

function getDB(): DB {
  if (!cache) cache = load();
  return cache;
}

function save(db: DB) {
  cache = db;
  if (typeof window !== "undefined") localStorage.setItem(KEY, JSON.stringify(db));
  listeners.forEach((l) => l());
}

export function useDB() {
  const [, setTick] = useState(0);
  useEffect(() => {
    const l = () => setTick((t) => t + 1);
    listeners.add(l);
    return () => { listeners.delete(l); };
  }, []);
  return getDB();
}

export const dbActions = {
  addParty(p: Omit<Party, "id" | "balance">) {
    const db = getDB();
    save({ ...db, parties: [...db.parties, { ...p, id: uid(), balance: 0 }] });
  },
  addOrder(o: Omit<Order, "id">) {
    const db = getDB();
    const order: Order = { ...o, id: uid() };
    const ledger: LedgerEntry = {
      id: uid(), partyId: o.partyId, date: o.date,
      description: `Order: ${o.item} x${o.qty}`, debit: o.amount, credit: 0,
    };
    const parties = db.parties.map((p) =>
      p.id === o.partyId ? { ...p, balance: p.balance + (o.status === "Pending" ? o.amount : 0) } : p
    );
    save({ ...db, orders: [order, ...db.orders], ledger: [ledger, ...db.ledger], parties });
  },
  addPayment(pay: Omit<Payment, "id">) {
    const db = getDB();
    const payment: Payment = { ...pay, id: uid() };
    const ledger: LedgerEntry = {
      id: uid(), partyId: pay.partyId, date: pay.date,
      description: `Payment (${pay.method})${pay.note ? " — " + pay.note : ""}`,
      debit: 0, credit: pay.amount,
    };
    const parties = db.parties.map((p) =>
      p.id === pay.partyId ? { ...p, balance: p.balance - pay.amount } : p
    );
    save({ ...db, payments: [payment, ...db.payments], ledger: [ledger, ...db.ledger], parties });
  },
};

export function formatINR(n: number) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
}

export function partyName(db: DB, id: string) {
  return db.parties.find((p) => p.id === id)?.name ?? "—";
}
