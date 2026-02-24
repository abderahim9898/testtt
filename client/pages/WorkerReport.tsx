import { useState } from "react";
import { usePointages } from "@/hooks/usePointages";
import { translations } from "@/i18n/translations";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Download, Loader2 } from "lucide-react";
import { UnifiedFilter } from "@/components/UnifiedFilter";
import { format, startOfMonth, endOfMonth } from "date-fns";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

export default function WorkerReport() {
  const [filters, setFilters] = useState<{
    startDate?: string;
    endDate?: string;
  }>({
    startDate: format(startOfMonth(new Date()), "yyyy-MM-dd"),
    endDate: format(endOfMonth(new Date()), "yyyy-MM-dd"),
  });

  const { pointages, loading } = usePointages(filters);
  const [isGenerating, setIsGenerating] = useState(false);

  // Group data by worker (matricule)
  const workerData = pointages.reduce((acc, curr) => {
    if (!acc[curr.matricule]) {
      acc[curr.matricule] = {
        matricule: curr.matricule,
        name: curr.name,
        group: curr.group,
        daysWorked: new Set(),
        totalHours: 0,
        incompleteDays: 0,
        records: []
      };
    }
    
    acc[curr.matricule].daysWorked.add(curr.date);
    acc[curr.matricule].totalHours += curr.hours;
    if (curr.hours < 8) {
      acc[curr.matricule].incompleteDays += 1;
    }
    acc[curr.matricule].records.push(curr);
    
    return acc;
  }, {} as Record<string, any>);

  const workers = Object.values(workerData).sort((a: any, b: any) => a.name.localeCompare(b.name));

  const generatePDF = () => {
    setIsGenerating(true);
    try {
      const doc = new jsPDF();
      const title = `${translations.allWorkersReport} (${filters.startDate} - ${filters.endDate})`;
      
      doc.setFontSize(18);
      doc.text(title, 14, 22);
      
      const tableData = workers.map((w: any) => [
        w.matricule,
        w.name,
        w.group,
        w.daysWorked.size,
        w.records.length,
        w.totalHours.toFixed(2),
        w.incompleteDays
      ]);

      autoTable(doc, {
        startY: 30,
        head: [[
          translations.id,
          translations.name,
          translations.group,
          translations.daysWorked,
          translations.totalDays,
          translations.totalHoursLabel,
          translations.incompleteDays
        ]],
        body: tableData,
      });

      doc.save(`Worker_Report_${filters.startDate}_to_${filters.endDate}.pdf`);
    } catch (error) {
      console.error("Error generating PDF:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">{translations.workerReportTitle}</h2>
          <p className="text-muted-foreground">
            {translations.workerReportSubtitle}
          </p>
        </div>
        <Button 
          onClick={generatePDF} 
          disabled={workers.length === 0 || isGenerating}
          className="w-full md:w-auto"
        >
          {isGenerating ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Download className="mr-2 h-4 w-4" />
          )}
          {translations.convertToPdf}
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <FileText className="w-5 h-5 text-primary" />
            {translations.filterData}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <UnifiedFilter
            onFilterChange={(newFilters) => {
              setFilters({
                startDate: newFilters.startDate,
                endDate: newFilters.endDate,
              });
            }}
          />
        </CardContent>
      </Card>

      {loading ? (
        <div className="flex items-center justify-center p-12">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      ) : workers.length > 0 ? (
        <div className="grid grid-cols-1 gap-4">
          <Card>
            <CardHeader>
              <CardTitle>{translations.allWorkersReport}</CardTitle>
              <CardDescription>
                {workers.length} {translations.workers}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative overflow-x-auto border rounded-lg">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs uppercase bg-muted">
                    <tr>
                      <th className="px-4 py-3 font-medium">{translations.id}</th>
                      <th className="px-4 py-3 font-medium">{translations.name}</th>
                      <th className="px-4 py-3 font-medium">{translations.group}</th>
                      <th className="px-4 py-3 font-medium text-center">{translations.daysWorked}</th>
                      <th className="px-4 py-3 font-medium text-center">{translations.totalDays}</th>
                      <th className="px-4 py-3 font-medium text-center">{translations.totalHoursLabel}</th>
                      <th className="px-4 py-3 font-medium text-center">{translations.incompleteDays}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {workers.map((worker: any) => (
                      <tr key={worker.matricule} className="hover:bg-muted/50 transition-colors">
                        <td className="px-4 py-3 font-mono text-xs">{worker.matricule}</td>
                        <td className="px-4 py-3 font-medium">{worker.name}</td>
                        <td className="px-4 py-3 text-muted-foreground">{worker.group}</td>
                        <td className="px-4 py-3 text-center">{worker.daysWorked.size}</td>
                        <td className="px-4 py-3 text-center">{worker.records.length}</td>
                        <td className="px-4 py-3 text-center font-semibold">{worker.totalHours.toFixed(2)}</td>
                        <td className="px-4 py-3 text-center">
                          <span className={worker.incompleteDays > 0 ? "text-destructive font-medium" : "text-muted-foreground"}>
                            {worker.incompleteDays}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      ) : (
        <Card className="p-12 text-center">
          <div className="flex flex-col items-center gap-2">
            <FileText className="w-12 h-12 text-muted-foreground opacity-20" />
            <p className="text-muted-foreground">{translations.noPointageRecords}</p>
          </div>
        </Card>
      )}
    </div>
  );
}
