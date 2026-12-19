"use client";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
const k = (v: number) => (Math.abs(v) >= 1e6 ? (v / 1e6).toFixed(1) + "M" : Math.abs(v) >= 1e3 ? Math.round(v / 1e3) + "K" : String(v));
const tip = { contentStyle: { borderRadius: 10, border: "1px solid #e3e8e8", fontSize: 12 }, formatter: (v: unknown) => "$" + Math.round(Number(v)).toLocaleString("en-US") };
export function SpendChart({ data }: { data: { label: string; outflow: number }[] }) {
  return <div className="h-[200px]"><ResponsiveContainer width="100%" height="100%"><BarChart data={data}><CartesianGrid vertical={false} stroke="#eef1f1" /><XAxis dataKey="label" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} /><YAxis tickFormatter={k} tick={{ fontSize: 11 }} axisLine={false} tickLine={false} width={44} /><Tooltip {...tip} /><Bar dataKey="outflow" name="Spend" fill="#508b7e" radius={[4, 4, 0, 0]} /></BarChart></ResponsiveContainer></div>;
}
export function RevenueChart({ data }: { data: { label: string; revenue: number }[] }) {
  return <div className="h-[200px]"><ResponsiveContainer width="100%" height="100%"><AreaChart data={data}><CartesianGrid vertical={false} stroke="#eef1f1" /><XAxis dataKey="label" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} /><YAxis tickFormatter={k} tick={{ fontSize: 11 }} axisLine={false} tickLine={false} width={44} /><Tooltip {...tip} /><Area dataKey="revenue" name="Revenue" stroke="#366170" fill="#d2e3e9" strokeWidth={2} /></AreaChart></ResponsiveContainer></div>;
}
export function CashChart({ data }: { data: { label: string; cash: number }[] }) {
  return <div className="h-[320px]"><ResponsiveContainer width="100%" height="100%"><LineChart data={data}><CartesianGrid vertical={false} stroke="#eef1f1" /><XAxis dataKey="label" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} /><YAxis tickFormatter={k} tick={{ fontSize: 11 }} axisLine={false} tickLine={false} width={50} /><Tooltip {...tip} /><Line dataKey="cash" name="Projected cash" stroke="#366170" strokeWidth={2.5} dot={{ r: 3 }} /></LineChart></ResponsiveContainer></div>;
}
export function FlowChart({ data }: { data: { label: string; inflow: number; outflow: number }[] }) {
  return <div className="h-[280px]"><ResponsiveContainer width="100%" height="100%"><BarChart data={data}><CartesianGrid vertical={false} stroke="#eef1f1" /><XAxis dataKey="label" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} /><YAxis tickFormatter={k} tick={{ fontSize: 11 }} axisLine={false} tickLine={false} width={50} /><Tooltip {...tip} /><Bar dataKey="inflow" name="Cash in" fill="#97c3b9" radius={[4, 4, 0, 0]} /><Bar dataKey="outflow" name="Cash out" fill="#366170" radius={[4, 4, 0, 0]} /></BarChart></ResponsiveContainer></div>;
}
