import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Printer, Snowflake } from "lucide-react";
import { useDB, formatINR, partyName } from "@/lib/store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export const Route = createFileRoute("/_authenticated/invoices")({ component: InvoicesPage });

function InvoicesPage() {
  const db = useDB();
  const [orderId, setOrderId] = useState<string>(db.orders[0]?.id ?? "");
  const order = db.orders.find((o) => o.id === orderId);
  const party = order ? db.parties.find((p) => p.id === order.partyId) : null;

  const tax = order ? Math.round(order.amount * 0.18) : 0;
  const grand = order ? order.amount + tax : 0;
  const paid = order?.status === "Paid" ? grand : Math.round(grand * 0.4);
  const due = grand - paid;

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between gap-3">
          <div>
            <CardTitle className="text-base">Invoice Preview</CardTitle>
            <p className="text-sm text-muted-foreground">Generate and print professional invoices.</p>
          </div>
          <div className="flex items-center gap-2 print:hidden">
            <Select value={orderId} onValueChange={setOrderId}>
              <SelectTrigger className="w-72"><SelectValue placeholder="Select order" /></SelectTrigger>
              <SelectContent>
                {db.orders.map((o) => (
                  <SelectItem key={o.id} value={o.id}>
                    {partyName(db, o.partyId)} — {o.item} ({formatINR(o.amount)})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button onClick={() => window.print()} className="gradient-brand text-white">
              <Printer className="mr-1 h-4 w-4" /> Print
            </Button>
          </div>
        </CardHeader>
      </Card>

      {order && party && (
        <Card className="mx-auto max-w-3xl print:shadow-none">
          <CardContent className="p-10">
            <div className="flex items-start justify-between border-b pb-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl gradient-brand">
                  <Snowflake className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold">Ans Climax Home Appliances</h2>
                  <p className="text-xs text-muted-foreground">Sales · Service · After-care</p>
                  <p className="text-xs text-muted-foreground">GSTIN: 32ABCDE1234F1Z5</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs uppercase text-muted-foreground">Invoice</p>
                <p className="text-lg font-semibold">#INV-{order.id.slice(0, 6).toUpperCase()}</p>
                <p className="text-xs text-muted-foreground">Date: {order.date}</p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-6 text-sm">
              <div>
                <p className="text-xs uppercase text-muted-foreground">Billed To</p>
                <p className="mt-1 font-semibold">{party.name}</p>
                <p className="text-muted-foreground">{party.address}</p>
                <p className="text-muted-foreground">{party.phone}</p>
              </div>
              <div className="text-right">
                <p className="text-xs uppercase text-muted-foreground">Status</p>
                <p className={`mt-1 font-semibold ${order.status === "Paid" ? "text-success" : "text-destructive"}`}>
                  {order.status}
                </p>
              </div>
            </div>

            <table className="mt-8 w-full text-sm">
              <thead className="bg-muted/50 text-xs uppercase text-muted-foreground">
                <tr>
                  <th className="px-3 py-2 text-left font-medium">Item</th>
                  <th className="px-3 py-2 text-right font-medium">Qty</th>
                  <th className="px-3 py-2 text-right font-medium">Rate</th>
                  <th className="px-3 py-2 text-right font-medium">Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="px-3 py-3">{order.item}</td>
                  <td className="px-3 py-3 text-right">{order.qty}</td>
                  <td className="px-3 py-3 text-right">{formatINR(order.amount / order.qty)}</td>
                  <td className="px-3 py-3 text-right font-medium">{formatINR(order.amount)}</td>
                </tr>
              </tbody>
            </table>

            <div className="mt-6 flex justify-end">
              <div className="w-72 space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>{formatINR(order.amount)}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">GST (18%)</span><span>{formatINR(tax)}</span></div>
                <div className="flex justify-between border-t pt-2 text-base font-semibold"><span>Grand Total</span><span>{formatINR(grand)}</span></div>
                <div className="flex justify-between text-success"><span>Paid</span><span>{formatINR(paid)}</span></div>
                <div className="flex justify-between font-semibold text-destructive"><span>Balance Due</span><span>{formatINR(due)}</span></div>
              </div>
            </div>

            <div className="mt-10 border-t pt-4 text-center text-xs text-muted-foreground">
              Thank you for your business · Ans Climax Home Appliances
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
