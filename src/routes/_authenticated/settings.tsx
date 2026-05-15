import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_authenticated/settings")({ component: SettingsPage });

function SettingsPage() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader><CardTitle className="text-base">Business Profile</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          <div className="space-y-1.5"><Label>Business Name</Label><Input defaultValue="Ans Climax Home Appliances" /></div>
          <div className="space-y-1.5"><Label>GSTIN</Label><Input defaultValue="32ABCDE1234F1Z5" /></div>
          <div className="space-y-1.5"><Label>Phone</Label><Input defaultValue="+91 90000 00000" /></div>
          <div className="space-y-1.5"><Label>Address</Label><Input defaultValue="MG Road, Kochi, Kerala" /></div>
          <Button className="gradient-brand text-white">Save Changes</Button>
        </CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle className="text-base">Preferences</CardTitle></CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground">
          <p>Currency: <span className="font-medium text-foreground">INR (₹)</span></p>
          <p>Tax: <span className="font-medium text-foreground">GST 18%</span></p>
          <p>Invoice prefix: <span className="font-medium text-foreground">INV-</span></p>
          <p>Theme: <span className="font-medium text-foreground">Premium Blue · Teal</span></p>
        </CardContent>
      </Card>
    </div>
  );
}
