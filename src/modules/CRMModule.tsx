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
import { Input } from '@/components/ui/input';
import { Search, UserPlus, Target, MessageSquare, Star } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Lead } from '@/types';

const mockLeads: Lead[] = [
  { id: '1', name: 'James Wilson', company: 'Global Tech Corp', status: 'qualified', score: 88, notes: 'Interested in volume production of NextGen chassis.' },
  { id: '2', name: 'Sarah Chen', company: 'Innovative Systems Ltd', status: 'proposal', score: 94, notes: 'RFP for 2000 units sent last week.' },
  { id: '3', name: 'Mark Miller', company: 'Miller Dynamics', status: 'new', score: 45, notes: 'Inbound lead via website.' },
];

export function CRMModule() {
  const [leads] = useState<Lead[]>(mockLeads);
  const { t, language } = useLanguage();

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-emerald-600";
    if (score >= 70) return "text-amber-600";
    return "text-slate-400";
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight font-mono italic">{t.crm.title}</h1>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2 border-slate-200">
            <Target className="w-4 h-4" />
            {t.crm.lead_scoring}
          </Button>
          <Button className="bg-black text-white gap-2">
            <UserPlus className="w-4 h-4" />
            {t.crm.new_lead}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="shadow-none border-slate-200">
            <CardHeader className="flex flex-row items-center justify-between pb-4">
              <CardTitle className="text-lg">{t.crm.pipeline}</CardTitle>
              <div className="relative w-full max-w-[240px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input placeholder={t.crm.search_placeholder} className="pl-10 h-8" />
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent border-slate-100">
                    <TableHead>{t.crm.contact}</TableHead>
                    <TableHead>{t.crm.company}</TableHead>
                    <TableHead>{t.crm.status}</TableHead>
                    <TableHead>{t.crm.score}</TableHead>
                    <TableHead className="text-right">{t.crm.actions}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {leads.map((lead) => (
                    <TableRow key={lead.id} className="border-slate-100 group">
                      <TableCell>
                        <div className="font-medium">{lead.name}</div>
                      </TableCell>
                      <TableCell className="text-slate-500">{lead.company}</TableCell>
                      <TableCell>
                        <Badge variant="secondary" className="capitalize text-[10px] tracking-wide">{lead.status}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className={`flex items-center gap-1.5 font-bold font-mono ${getScoreColor(lead.score)}`}>
                          <Star className="w-3 h-3 fill-current" />
                          {lead.score}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 group-hover:text-slate-900 transition-colors">
                          <MessageSquare className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-slate-200 shadow-none bg-slate-50 border-dashed">
            <CardHeader>
              <CardTitle className="text-xs font-bold text-slate-400 uppercase tracking-widest text-center">{t.crm.health}</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center py-6">
              <div className="text-4xl font-bold text-slate-900">$2.4M</div>
              <p className="text-xs text-slate-500 mt-2 uppercase tracking-wide">{t.crm.projected}</p>
            </CardContent>
          </Card>

          <Card className="border-slate-200 shadow-none">
            <CardHeader>
              <CardTitle className="text-xs font-bold text-slate-400 uppercase tracking-widest">{t.crm.next_steps}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <ActionStep contact="Sarah Chen" action={language === 'id' ? "Tindak lanjuti proposal" : "Follow-up on proposal"} urgency="high" />
              <ActionStep contact="James Wilson" action={language === 'id' ? "Jadwalkan kunjungan pabrik" : "Schedule factory visit"} urgency="medium" />
              <ActionStep contact="New Lead" action={language === 'id' ? "Kualifikasi Sistem Inovatif" : "Qualify Innovative Systems"} urgency="low" />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function ActionStep({ contact, action, urgency }: { contact: string; action: string; urgency: string }) {
  return (
    <div className="flex gap-3 items-start border-b border-slate-100 last:border-0 pb-3 last:pb-0">
      <div className={cn(
        "w-2 h-2 rounded-full mt-1.5 shrink-0",
        urgency === 'high' ? "bg-red-500" : urgency === 'medium' ? "bg-amber-500" : "bg-slate-400"
      )} />
      <div>
        <p className="text-xs font-bold text-slate-900">{contact}</p>
        <p className="text-xs text-slate-500">{action}</p>
      </div>
    </div>
  );
}
