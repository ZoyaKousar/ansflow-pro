import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useDB, formatINR } from "@/lib/store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export const Route = createFileRoute("/_authenticated/ledger")({ component: LedgerPage });

function LedgerPage() {
  const db = useDB();
  const [partyId, setPartyId] = useState<string>(db.parties[0]?.id ?? "");

  const rows = useMemo(() => {
    const entries = db.ledger
      .filter((e) => e.partyId === partyId)
      .slice()
      .sort((a, b) => a.date.localeCompare(b.date));
    let bal = 0;
    return entries.map((e) => {
      bal += e.debit - e.credit;
      return { ...e, balance: bal };
    });
  }, [db.ledger, partyId]);

  const party = db.parties.find((p) => p.id === partyId);
  const totalDebit = rows.reduce((s, r) => s + r.debit, 0);
  const totalCredit = rows.reduce((s, r) => s + r.credit, 0);

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <CardTitle className="text-base">Party Ledger</CardTitle>
            <p className="text-sm text-muted-foreground">Statement of account for the selected party.</p>
          </div>
          <Select value={partyId} onValueChange={setPartyId}>
            <SelectTrigger className="w-64"><SelectValue placeholder="Select party" /></SelectTrigger>
            <SelectContent>
              {db.parties.map((p) => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
            </SelectContent>
          </Select>
        </CardHeader>
        <CardContent>
          {party && (
            <div className="mb-4 grid gap-3 sm:grid-cols-3">
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <p className="text-xs uppercase text-muted-foreground">Total Debit</p>
                <p className="mt-1 text-lg font-semibold text-destructive">{formatINR(totalDebit)}</p>
              </div>
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <p className="text-xs uppercase text-muted-foreground">Total Credit</p>
                <p className="mt-1 text-lg font-semibold text-success">{formatINR(totalCredit)}</p>
              </div>
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <p className="text-xs uppercase text-muted-foreground">Closing Balance</p>
                <p className="mt-1 text-lg font-semibold">{formatINR(party.balance)}</p>
              </div>
            </div>
          )}

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-xs uppercase tracking-wide text-muted-foreground">
                <tr className="border-b">
                  <th className="py-2 pr-4 font-medium">Date</th>
                  <th className="py-2 pr-4 font-medium">Description</th>
                  <th className="py-2 pr-4 font-medium text-right">Debit</th>
                  <th className="py-2 pr-4 font-medium text-right">Credit</th>
                  <th className="py-2 font-medium text-right">Balance</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id} className="border-b last:border-0">
                    <td className="py-3 pr-4">{r.date}</td>
                    <td className="py-3 pr-4 text-muted-foreground">{r.description}</td>
                    <td className="py-3 pr-4 text-right text-destructive">{r.debit ? formatINR(r.debit) : "—"}</td>
                    <td className="py-3 pr-4 text-right text-success">{r.credit ? formatINR(r.credit) : "—"}</td>
                    <td className="py-3 text-right font-semibold">{formatINR(r.balance)}</td>
                  </tr>
                ))}
                {rows.length === 0 && (
                  <tr><td colSpan={5} className="py-8 text-center text-muted-foreground">No transactions.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
