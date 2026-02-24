import { useState } from "react";
import { usePointages, useAllGroups } from "@/hooks/usePointages";
import { translations } from "@/i18n/translations";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Download, Loader2, Users } from "lucide-react";
import { UnifiedFilter } from "@/components/UnifiedFilter";
import { GroupCombobox } from "@/components/GroupCombobox";
import { format, startOfMonth, endOfMonth } from "date-fns";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

export default function WorkerReport() {
  const [filters, setFilters] = useState<{
    startDate?: string;
    endDate?: string;
    group?: string;
  }>({
    startDate: format(startOfMonth(new Date()), "yyyy-MM-dd"),
    endDate: format(endOfMonth(new Date()), "yyyy-MM-dd"),
    group: "",
  });

  const { pointages, loading } = usePointages({
    startDate: filters.startDate,
    endDate: filters.endDate,
  });
  const { allGroups } = useAllGroups({
    startDate: filters.startDate,
    endDate: filters.endDate,
  });
  const [isGenerating, setIsGenerating] = useState(false);

  // Filter pointages by group locally
  const filteredPointages = filters.group
    ? pointages.filter((p) => p.group === filters.group)
    : pointages;

  // Group data by worker (matricule)
  const workerData = filteredPointages.reduce((acc, curr) => {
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

  const generateSingleWorkerPDF = (worker: any) => {
    try {
      const doc = new jsPDF();
      const title = `${translations.workerReportTitle}: ${worker.name} (${worker.matricule})`;
      const subtitle = `Période: ${filters.startDate} au ${filters.endDate}`;

      doc.setFontSize(18);
      doc.text(title, 14, 22);
      doc.setFontSize(12);
      doc.text(subtitle, 14, 30);

      doc.setFontSize(14);
      doc.text("Résumé des statistiques", 14, 45);

      autoTable(doc, {
        startY: 50,
        head: [[
          translations.daysWorked,
          translations.totalDays,
          translations.totalHoursLabel,
          translations.incompleteDays
        ]],
        body: [[
          worker.daysWorked.size,
          worker.records.length,
          worker.totalHours.toFixed(2),
          worker.incompleteDays
        ]],
      });

      doc.setFontSize(14);
      doc.text("Détails des présences", 14, (doc as any).lastAutoTable.finalY + 15);

      const recordsData = worker.records
        .sort((a: any, b: any) => a.date.localeCompare(b.date))
        .map((r: any) => [
          r.date,
          r.group,
          r.hours.toFixed(2)
        ]);

      autoTable(doc, {
        startY: (doc as any).lastAutoTable.finalY + 20,
        head: [[
          translations.date,
          translations.group,
          translations.hours
        ]],
        body: recordsData,
      });

      doc.save(`Rapport_${worker.name.replace(/\s+/g, '_')}_${filters.startDate}_to_${filters.endDate}.pdf`);
    } catch (error) {
      console.error("Error generating single worker PDF:", error);
    }
  };

  const generatePDF = () => {
    setIsGenerating(true);
    try {
      const doc = new jsPDF();
      let title = `${translations.allWorkersReport} (${filters.startDate} - ${filters.endDate})`;
      if (filters.group) {
        title = `${translations.workerReportTitle}: ${filters.group} (${filters.startDate} - ${filters.endDate})`;
      }
      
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
        <CardContent className="space-y-4">
          <UnifiedFilter
            onFilterChange={(newFilters) => {
              setFilters((prev) => ({
                ...prev,
                startDate: newFilters.startDate,
                endDate: newFilters.endDate,
              }));
            }}
          />

          <div className="pt-4 border-t space-y-2">
            <label className="text-sm font-medium flex items-center gap-2">
              <Users className="w-4 h-4" />
              {translations.group}
            </label>
            <div className="flex gap-2">
              <div className="flex-1">
                <GroupCombobox
                  value={filters.group || ""}
                  onChange={(value) => setFilters((prev) => ({ ...prev, group: value }))}
                  availableGroups={allGroups}
                  placeholder={translations.allGroups}
                />
              </div>
              {filters.group && (
                <Button
                  variant="outline"
                  onClick={() => setFilters((prev) => ({ ...prev, group: "" }))}
                >
                  {translations.clear}
                </Button>
              )}
            </div>
          </div>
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
                      <th className="px-4 py-3 font-medium text-center">PDF</th>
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
                        <td className="px-4 py-3 text-center">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => generateSingleWorkerPDF(worker)}
                            className="h-8 w-8 text-primary hover:text-primary hover:bg-primary/10"
                            title={translations.convertToPdf}
                          >
                            <Download className="h-4 w-4" />
                          </Button>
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
