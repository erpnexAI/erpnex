import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { cn } from '@/lib/utils';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { DollarSign, FileText, Download, Wallet, CreditCard, Landmark, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Transaction } from '@/types';

const mockTransactions: Transaction[] = [
  { id: 'TX-5001', date: '2026-05-10', description: 'Raw Aluminum Purchase - V-042', amount: 4500, type: 'credit', account: 'Accounts Payable' },
  { id: 'TX-5002', date: '2026-05-09', description: 'Customer Invoice - Global Tech', amount: 12500, type: 'debit', account: 'Accounts Receivable' },
  { id: 'TX-5003', date: '2026-05-08', description: 'Payroll - May Week 1', amount: 28000, type: 'credit', account: 'Cash' },
];

export function AccountingModule() {
  const [txs] = useState<Transaction[]>(mockTransactions);
  const { t, language } = useLanguage();

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-mono italic text-foreground uppercase tracking-tighter leading-none">{t.accounting.title}</h1>
          <div className="flex items-center gap-3 mt-2">
            <Badge variant="outline" className="bg-emerald-500/5 text-emerald-500 border-emerald-500/20 font-mono text-[9px] uppercase tracking-widest h-5">
              <CheckCircle className="w-2.5 h-2.5 mr-1" />
              Finance Agent: Optimal
            </Badge>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2 border-border bg-accent text-foreground hover:bg-accent/80 text-xs font-bold uppercase tracking-wider">
            <Download className="w-4 h-4" />
            {t.accounting.tax_report}
          </Button>
          <Button className="bg-indigo-600 text-white gap-2 text-xs font-bold uppercase tracking-wider shadow-[0_0_15px_rgba(79,70,229,0.2)]">
            <FileText className="w-4 h-4" />
            {t.accounting.statement}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <FinanceCard title={language === 'id' ? "Saldo Kas" : "Cash Balance"} value="$142,500.00" icon={Wallet} trend="+2.4%" />
        <FinanceCard title={t.accounting.outstanding_ar} value="$84,200.00" icon={Landmark} trend="+12.5%" />
        <FinanceCard title={t.accounting.outstanding_ap} value="$38,900.00" icon={CreditCard} trend="-5.4%" />
      </div>

      <Card className="shadow-none border-border bg-card">
        <CardHeader>
          <CardTitle className="text-lg text-foreground">{t.accounting.ledger}</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent border-border">
                <TableHead>{language === 'id' ? "TANGGAL" : "DATE"}</TableHead>
                <TableHead>{language === 'id' ? "Deskripsi" : "Description"}</TableHead>
                <TableHead>{language === 'id' ? "Akun" : "Account"}</TableHead>
                <TableHead>Type</TableHead>
                <TableHead className="text-right">{t.accounting.amount}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {txs.map((tx) => (
                <TableRow key={tx.id} className="border-border">
                  <TableCell className="font-mono text-xs text-muted-foreground">{tx.date}</TableCell>
                  <TableCell className="font-medium text-foreground">{tx.description}</TableCell>
                  <TableCell className="text-muted-foreground text-xs uppercase tracking-wider">{tx.account}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={cn(
                      "uppercase text-[10px]",
                      tx.type === 'debit' ? "border-emerald-500/20 text-emerald-600 bg-emerald-500/10" : "border-border text-muted-foreground bg-accent"
                    )}>
                      {tx.type}
                    </Badge>
                  </TableCell>
                  <TableCell className={cn(
                    "text-right font-mono font-bold",
                    tx.type === 'debit' ? "text-emerald-600" : "text-foreground"
                  )}>
                    {tx.type === 'debit' ? '+' : '-'}${tx.amount.toLocaleString()}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      
      <div className="p-8 border border-border bg-card rounded-2xl flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-2">{t.accounting.compliance}</h3>
          <p className="text-foreground font-medium">
            {language === 'id' 
              ? "Semua acara keuangan saat ini sedang diaudit secara real-time oleh NexAI untuk kepatuhan pajak." 
              : "All financial events are currently being audited in real-time by NexAI for tax compliance."
            }
          </p>
        </div>
        <div className="flex items-center gap-2 text-emerald-600 bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-500/20 text-xs font-bold uppercase">
          <CheckCircle className="w-3 h-3" />
          {language === 'id' ? "Sistem Patuh" : "System Compliant"}
        </div>
      </div>
    </div>
  );
}

function FinanceCard({ title, value, icon: Icon, trend }: any) {
  return (
    <Card className="border-border shadow-none bg-card">
      <CardContent className="pt-6">
        <div className="flex items-center justify-between mb-4">
          <div className="p-2 bg-accent rounded-lg">
            <Icon className="w-5 h-5 text-muted-foreground" />
          </div>
          <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{trend} vs LY</span>
        </div>
        <p className="text-sm font-medium text-muted-foreground">{title}</p>
        <h3 className="text-2xl font-bold tracking-tight mt-1 text-foreground">{value}</h3>
      </CardContent>
    </Card>
  );
}
