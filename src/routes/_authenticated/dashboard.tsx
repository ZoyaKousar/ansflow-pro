import { createFileRoute } from "@tanstack/react-router";
import { Users, ShoppingCart, IndianRupee, AlertCircle, ArrowUpRight } from "lucide-react";
import { useDB, formatINR, partyName } from "@/lib/store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BrandLogo } from "@/components/BrandLogo";

export const Route = createFileRoute("/_authenticated/dashboard")({
  component: DashboardPage,
});

function StatCard({ title, value, icon: Icon, trend, accent }: {
  title: string; value: string; icon: React.ComponentType<{ className?: string }>; trend?: string; accent: string;
}) {
  return (
    <Card className="overflow-hidden">
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{title}</p>
            <p className="mt-2 text-2xl font-semibold">{value}</p>
            {trend && (
              <p className="mt-1 inline-flex items-center gap-1 text-xs text-success">
                <ArrowUpRight className="h-3 w-3" /> {trend}
              </p>
            )}
          </div>
          <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${accent}`}>
            <Icon className="h-5 w-5 text-white" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function DashboardPage() {
  const db = useDB();
  const totalRevenue = db.orders.reduce((s, o) => s + o.amount, 0);
  const pending = db.parties.reduce((s, p) => s + Math.max(0, p.balance), 0);

  const recent = db.ledger.slice(0, 6);

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-gradient-to-br from-[#F5EFE6] via-card to-[#EFE3D2] p-6 shadow-elegant">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#6B2B1F]/5 blur-2xl" />
        <div className="absolute -bottom-12 -left-8 h-44 w-44 rounded-full bg-[#C0392B]/5 blur-2xl" />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <BrandLogo size="lg" />
          <div className="text-sm text-muted-foreground sm:text-right">
            <p className="font-medium text-foreground">Welcome back</p>
            <p>Your business at a glance</p>
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Parties" value={String(db.parties.length)} icon={Users} accent="bg-primary" trend="+2 this month" />
        <StatCard title="Total Orders" value={String(db.orders.length)} icon={ShoppingCart} accent="bg-accent" trend="+4 this week" />
        <StatCard title="Total Revenue" value={formatINR(totalRevenue)} icon={IndianRupee} accent="bg-success" trend="+12.4%" />
        <StatCard title="Pending Balance" value={formatINR(pending)} icon={AlertCircle} accent="bg-destructive" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="text-left text-xs uppercase tracking-wide text-muted-foreground">
                  <tr className="border-b">
                    <th className="py-2 pr-4 font-medium">Party</th>
                    <th className="py-2 pr-4 font-medium">Description</th>
                    <th className="py-2 pr-4 font-medium text-right">Amount</th>
                    <th className="py-2 font-medium text-right">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recent.map((e) => {
                    const isCredit = e.credit > 0;
                    return (
                      <tr key={e.id} className="border-b last:border-0">
                        <td className="py-3 pr-4 font-medium">{partyName(db, e.partyId)}</td>
                        <td className="py-3 pr-4 text-muted-foreground">{e.description}</td>
                        <td className="py-3 pr-4 text-right font-medium">
                          {formatINR(isCredit ? e.credit : e.debit)}
                        </td>
                        <td className="py-3 text-right">
                          <Badge variant="outline" className={isCredit
                            ? "border-success/40 bg-success/10 text-success"
                            : "border-destructive/40 bg-destructive/10 text-destructive"}>
                            {isCredit ? "Paid" : "Pending"}
                          </Badge>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Top Parties by Balance</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[...db.parties].sort((a, b) => b.balance - a.balance).slice(0, 5).map((p) => (
              <div key={p.id} className="flex items-center justify-between rounded-lg border border-border bg-muted/30 px-3 py-2">
                <div>
                  <p className="text-sm font-medium">{p.name}</p>
                  <p className="text-xs text-muted-foreground">{p.phone}</p>
                </div>
                <span className={`text-sm font-semibold ${p.balance > 0 ? "text-destructive" : p.balance < 0 ? "text-success" : "text-muted-foreground"}`}>
                  {formatINR(p.balance)}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
