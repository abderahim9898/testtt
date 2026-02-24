import { useState } from "react";
import { usePointages, useAllGroups } from "@/hooks/usePointages";
import { translations } from "@/i18n/translations";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Download, Loader2, Users } from "lucide-react";
import { UnifiedFilter } from "@/components/UnifiedFilter";
import { GroupCombobox } from "@/components/GroupCombobox";
import { LanguageSelectionDialog } from "@/components/LanguageSelectionDialog";
import { format, startOfMonth, endOfMonth } from "date-fns";
import html2pdf from "html2pdf.js";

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
  const [languageDialogOpen, setLanguageDialogOpen] = useState(false);
  const [pendingPdfType, setPendingPdfType] = useState<"all" | "single" | null>(null);
  const [pendingWorker, setPendingWorker] = useState<any>(null);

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

  const getLabel = (key: string, language: "fr" | "ar" = "fr") => {
    if (language === "ar") {
      const arKey = `ar_${key}` as keyof typeof translations;
      return (translations[arKey] as string) || (translations[key as keyof typeof translations] as string);
    }
    return translations[key as keyof typeof translations] as string;
  };

  const generateWorkerHTML = (worker: any, language: "fr" | "ar" = "fr") => {
    const recordsHtml = worker.records
      .sort((a: any, b: any) => a.date.localeCompare(b.date))
      .map((r: any) => `
        <tr>
          <td style="padding: 8px; border-bottom: 1px solid #ddd;">${r.date}</td>
          <td style="padding: 8px; border-bottom: 1px solid #ddd;">${r.group}</td>
          <td style="padding: 8px; border-bottom: 1px solid #ddd; text-align: right;">${r.hours.toFixed(2)}</td>
        </tr>
      `)
      .join("");

    const isArabic = language === "ar";
    const dir = isArabic ? "rtl" : "ltr";

    return `
      <!DOCTYPE html>
      <html dir="${dir}">
      <head>
        <meta charset="UTF-8">
        <style>
          body {
            font-family: 'Arial', sans-serif;
            padding: 20px;
            direction: ${dir};
            text-align: ${isArabic ? 'right' : 'left'};
          }
          h1 {
            font-size: 24px;
            margin-bottom: 10px;
            border-bottom: 2px solid #333;
            padding-bottom: 10px;
          }
          h2 {
            font-size: 18px;
            margin-top: 20px;
            margin-bottom: 10px;
            color: #333;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 20px;
          }
          th {
            background-color: #f0f0f0;
            padding: 10px;
            border: 1px solid #ddd;
            text-align: ${isArabic ? 'right' : 'left'};
            font-weight: bold;
          }
          td {
            padding: 8px;
            border-bottom: 1px solid #ddd;
          }
          .summary-row {
            text-align: ${isArabic ? 'right' : 'left'};
          }
          .page-break {
            page-break-after: always;
            margin-bottom: 20px;
          }
        </style>
      </head>
      <body>
        <h1>${getLabel("workerReportTitle", language)}: ${worker.name} (${worker.matricule})</h1>
        <p><strong>${isArabic ? "الفترة" : "Période"}:</strong> ${filters.startDate} ${isArabic ? "إلى" : "au"} ${filters.endDate}</p>

        <h2>${getLabel("ar_statisticsSummary", language)}</h2>
        <table>
          <thead>
            <tr>
              <th>${getLabel("daysWorked", language)}</th>
              <th>${getLabel("totalDays", language)}</th>
              <th>${getLabel("totalHoursLabel", language)}</th>
              <th>${getLabel("incompleteDays", language)}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="summary-row">${worker.daysWorked.size}</td>
              <td class="summary-row">${worker.records.length}</td>
              <td class="summary-row">${worker.totalHours.toFixed(2)}</td>
              <td class="summary-row">${worker.incompleteDays}</td>
            </tr>
          </tbody>
        </table>

        <h2>${getLabel("ar_attendanceDetails", language)}</h2>
        <table>
          <thead>
            <tr>
              <th>${getLabel("date", language)}</th>
              <th>${getLabel("group", language)}</th>
              <th>${getLabel("hours", language)}</th>
            </tr>
          </thead>
          <tbody>
            ${recordsHtml}
          </tbody>
        </table>
        <div class="page-break"></div>
      </body>
      </html>
    `;
  };

  const generateSingleWorkerPDF = (worker: any) => {
    setPendingWorker(worker);
    setPendingPdfType("single");
    setLanguageDialogOpen(true);
  };

  const generatePDF = () => {
    setPendingPdfType("all");
    setLanguageDialogOpen(true);
  };

  const handleLanguageSelect = async (language: "fr" | "ar") => {
    setIsGenerating(true);
    try {
      let htmlContent = "";
      let filename = "";
      const startDate = filters.startDate || "";
      const endDate = filters.endDate || "";

      if (pendingPdfType === "single" && pendingWorker) {
        htmlContent = generateWorkerHTML(pendingWorker, language);
        filename = `Rapport_${pendingWorker.name.replace(/\s+/g, '_')}_${startDate}_to_${endDate}.pdf`;
      } else if (pendingPdfType === "all") {
        htmlContent = workers
          .map((worker) => generateWorkerHTML(worker, language))
          .join("");

        filename = filters.group
          ? `Rapport_${filters.group}_${startDate}_to_${endDate}.pdf`
          : `Rapport_Complet_${startDate}_to_${endDate}.pdf`;
      }

      const element = document.createElement("div");
      element.innerHTML = htmlContent;

      const opt = {
        margin: 10,
        filename: filename,
        image: { type: "png" as const, quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { orientation: "portrait" as const, unit: "mm", format: "a4" },
      };

      await html2pdf().set(opt).from(element).save();
    } catch (error) {
      console.error("Error generating PDF:", error);
    } finally {
      setIsGenerating(false);
      setPendingPdfType(null);
      setPendingWorker(null);
    }
  };

  return (
    <>
      <LanguageSelectionDialog
        open={languageDialogOpen}
        onLanguageSelect={handleLanguageSelect}
        onOpenChange={setLanguageDialogOpen}
      />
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
            onFilterChange={(startDate, endDate) => {
              setFilters((prev) => ({
                ...prev,
                startDate,
                endDate,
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
    </>
  );
}
