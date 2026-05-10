import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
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
import { Users, UserPlus, Briefcase, Calendar, ShieldCheck, Heart } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Employee } from '@/types';

const mockEmployees: Employee[] = [
  { id: 'E-001', name: 'John Doe', position: 'Production Manager', salary: 7500, joinDate: '2024-01-15' },
  { id: 'E-002', name: 'Alice Smith', position: 'Inventory Analyst', salary: 5200, joinDate: '2025-03-20' },
  { id: 'E-003', name: 'Bob Johnson', position: 'Quality Control Lead', salary: 6100, joinDate: '2024-11-10' },
];

export function HRModule() {
  const [employees] = useState<Employee[]>(mockEmployees);
  const { t, language } = useLanguage();

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight font-mono italic">{t.hrm.title}</h1>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Calendar className="w-4 h-4" />
            {language === 'id' ? "Siklus Penggajian" : "Payroll Run"}
          </Button>
          <Button className="bg-black text-white gap-2">
            <UserPlus className="w-4 h-4" />
            {language === 'id' ? "Rekrut Bakat" : "Hire Talent"}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="shadow-none border-slate-200">
            <CardHeader className="flex flex-row items-center justify-between pb-4">
              <CardTitle className="text-lg">{language === 'id' ? "Direktori Karyawan" : "Employee Directory"}</CardTitle>
              <Badge variant="secondary" className="bg-slate-100 text-slate-600 font-mono text-[10px]">TOTAL: {employees.length}</Badge>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent border-slate-100">
                    <TableHead>{language === 'id' ? "Karyawan" : "Employee"}</TableHead>
                    <TableHead>{language === 'id' ? "Jabatan" : "Position"}</TableHead>
                    <TableHead>{language === 'id' ? "Bergabung" : "Joined"}</TableHead>
                    <TableHead>{language === 'id' ? "Gaji" : "Salary"}</TableHead>
                    <TableHead className="text-right">{language === 'id' ? "Akses" : "Access"}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {employees.map((emp) => (
                    <TableRow key={emp.id} className="border-slate-100 group">
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-xs font-bold text-slate-500">
                            {emp.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <div className="font-medium">{emp.name}</div>
                            <div className="text-[10px] text-slate-400 font-mono tracking-wider">{emp.id}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-slate-600 text-sm">{emp.position}</TableCell>
                      <TableCell className="text-slate-400 text-xs font-mono">{emp.joinDate}</TableCell>
                      <TableCell className="font-mono text-sm">${emp.salary.toLocaleString()}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 group-hover:text-slate-900 transition-colors">
                          <ShieldCheck className="w-4 h-4" />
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
          <Card className="border-slate-200 shadow-none p-6 bg-slate-900 text-white">
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">{language === 'id' ? "Dasbor Bakat" : "Talent Dashboard"}</h3>
            <div className="space-y-4">
              <TalentStat label={language === 'id' ? "Skor Keterlibatan" : "Engagement Score"} value="4.8/5.0" />
              <TalentStat label={language === 'id' ? "Tingkat Retensi" : "Retention Rate"} value="98.2%" />
              <TalentStat label={language === 'id' ? "Penyelesaian Pelatihan" : "Training Compl."} value="84%" />
            </div>
          </Card>

          <Card className="border-slate-200 shadow-none overflow-hidden group border-dashed">
            <CardHeader className="flex flex-row items-center gap-3">
              <div className="p-2 bg-red-50 rounded-lg text-red-500">
                <Heart className="w-5 h-5 fill-current" />
              </div>
              <CardTitle className="text-sm font-bold uppercase">Culture Bot</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-xs text-slate-500 italic">
                {language === 'id' 
                  ? '"Terdeteksi pola halus kelelahan di Dept. Produksi. Sarankan penjadwalan makan siang tim dan penambahan jeda istirahat 15 menit ke Lini #4."'
                  : '"Detected subtle patterns of fatigue in Production Dept. Recommend scheduling a team lunch and adding 15m break buffer to Line #4."'
                }
              </p>
              <Button size="sm" variant="outline" className="w-full text-xs font-bold rounded-lg group-hover:bg-slate-50 transition-colors">
                {language === 'id' ? "Terapkan Strategi" : "Apply Strategy"}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function TalentStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-end border-b border-white/10 pb-2">
      <span className="text-xs text-white/50 uppercase tracking-widest leading-none">{label}</span>
      <span className="text-lg font-bold font-mono tracking-tight leading-none">{value}</span>
    </div>
  );
}

import { cn } from '@/lib/utils';
