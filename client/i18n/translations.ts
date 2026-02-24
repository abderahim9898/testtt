export const translations = {
  // Navigation
  dashboard: "Tableau de bord",
  upload: "Importer",
  download: "Téléchargement",
  delete: "Supprimer",
  groups: "Groupes",
  workers: "Travailleurs",

  // Descriptions
  dashboardDesc: "Vue d'ensemble et statistiques",
  uploadDesc: "Importer les fichiers de pointage",
  downloadDesc: "Exporter les données de pointage",
  deleteDesc: "Supprimer les enregistrements par date",
  groupsDesc: "Aperçu des groupes",
  workersDesc: "Recherche et détails",

  // Layout
  farmPointage: "F 20 Pointage",
  manager: "",
  version: "v1.0",

  // Dashboard
  dashboardTitle: "Tableau de bord",
  dashboardSubtitle:
    "Vue d'ensemble du pointage et des statistiques de la main-d'Œuvre",
  totalWorkers: "Travailleurs totaux",
  workingDays: "Jours travaillés",
  totalHours: "Heures totales",
  totalGroups: "Groupes totaux",
  uniqueWorkers: "Travailleurs uniques",
  daysWithRecords: "Jours avec enregistrements",
  hoursWorked: "Heures travaillées",
  teamsEncargados: "Équipes/Encargados",
  groupsOverview: "Aperçu des groupes",
  loadingStatistics: "Chargement des statistiques...",
  loadingGroups: "Chargement des groupes...",
  noGroupsFound:
    "Aucun groupe trouvé. Téléchargez les données de pointage pour commencer.",

  // Filter
  filterData: "Filtrer les données",
  quickQZ: "Rapide (QZ1/QZ2)",
  customDateRange: "Plage de dates personnalisée",
  year: "Année",
  month: "Mois",
  period: "Période",
  apply: "Appliquer",
  clear: "Effacer",
  fromDate: "Date de début",
  toDate: "Date de fin",
  applyFilter: "Appliquer le filtre",
  qz1Description: "QZ1: Jours 1-15 | QZ2: Jours 16-dernier jour du mois",
  customDateDescription:
    "Sélectionnez une plage de dates personnalisée pour filtrer vos données",

  // Months (French)
  january: "Janvier",
  february: "Février",
  march: "Mars",
  april: "Avril",
  may: "Mai",
  june: "Juin",
  july: "Juillet",
  august: "Août",
  september: "Septembre",
  october: "Octobre",
  november: "Novembre",
  december: "Décembre",

  // Period
  qz1: "QZ1 (1-15)",
  qz2: "QZ2 (16-31)",
  qz1Days: "QZ1 (Days 1-15)",
  qz2Days: "QZ2 (Days 16-31)",

  // Upload Page
  uploadTitle: "Télécharger le pointage",
  uploadSubtitle:
    "Importer les données de présence des travailleurs à partir de fichiers Excel ou CSV",
  uploadSuccess: "Données de pointage téléchargées avec succès!",
  uploadDescription: "Les données ont été ajoutées à la base de données.",

  // Download Page
  downloadTitle: "Télécharger le pointage",
  downloadSubtitle:
    "Exporter les données de présence des travailleurs en Excel",
  exportPointageData: "Exporter les données de pointage",
  selectDateForDownload:
    "Sélectionnez une date pour télécharger les enregistrements de présence",
  singleDay: "Un seul jour",
  periodQz: "Période (QZ)",
  selectDate: "Sélectionner la date",
  chooseDate:
    "Choisissez la date pour laquelle vous souhaitez télécharger les données de pointage",
  pointageRecordFound: "enregistrement de pointage trouvé",
  pointageRecordsFound: "enregistrements de pointage trouvés",
  workers: "Travailleurs",
  groups: "Groupes",
  downloadAsExcel: "Télécharger en Excel",
  downloadExcelAs: "Télécharger en tant qu'Excel",
  exporting: "Exportation...",
  exporting2: "Exporte...",
  noPointageRecords:
    "Aucun enregistrement de pointage trouvé pour les filtres sélectionnés",
  pointageDataExported: "données de pointage exportées vers",
  selectGroup: "Sélectionner un groupe (Optionnel)",
  allGroups: "Tous les groupes",
  filterPointagesByGroup:
    "Filtrer les pointages par un groupe spécifique (optionnel)",
  loadingPointageData: "Chargement des données de pointage...",
  preview: "Aperçu",
  moreRecords: "plus d'enregistrements",
  exportInformation: "Informations d'exportation",
  downloadFileIncludes:
    "Le fichier téléchargé comprend: Matricule/ID, Nom, Groupe, Date, Heures",
  filesExportedInExcel: "Les fichiers sont exportés au format Excel (.xlsx)",
  chooseSingleDay:
    "Choisissez un seul jour pour exporter les données d'une date spécifique",
  choosePeriodQz:
    "Choisissez Période (QZ) pour exporter les données d'une période mensuelle (QZ1: 1-15, QZ2: 16-dernier jour)",
  optionallyFilterByGroup: "Filtrez éventuellement par un groupe spécifique",

  // Delete Page
  deleteTitle: "Supprimer le pointage",
  deleteSubtitle:
    "Supprimer les enregistrements de présence par plage de dates",
  deletePointageRecords: "Supprimer les enregistrements de pointage",
  permanentlyRemoveAttendanceRecords:
    "Supprimer définitivement les enregistrements de présence dans une plage de dates",
  warningPermanentAction:
    "⚠️ Cette action est permanente et ne peut pas être annulée. Veuillez vérifier à nouveau la plage de dates avant de confirmer.",
  pleaseSelectBothDates:
    "Veuillez sélectionner les deux dates de début et de fin",
  startDateMustBeforeEndDate:
    "La date de début doit être antérieure à la date de fin",
  successfullyDeleted: "✓ Supprimé avec succès",
  pointageRecordDeleted: "enregistrement de pointage",
  pointageRecordsDeleted: "enregistrements de pointage",
  deleteRecordsFromTo: "Supprimer les enregistrements du",
  permanentDeleteConfirm:
    "Cela supprimera définitivement tous les enregistrements de pointage dans cette plage de dates. Cette action ne peut pas être annulée.",
  confirmDelete: "Confirmer la suppression",
  cancel: "Annuler",
  deleting: "Suppression...",
  deleteRecordsInDateRange:
    "Supprimer les enregistrements dans la plage de dates",
  deletionInformation: "Informations de suppression",
  allPointageRecordsBetween:
    "Tous les enregistrements de pointage entre les dates sélectionnées seront supprimés",
  thisActionPermanent:
    "Cette action est permanente et ne peut pas être annulée",
  confirmationDialogWillAppear:
    "Un dialogue de confirmation apparaîtra avant la suppression",
  bothStartAndEndDatesInclusive:
    "Les dates de début et de fin incluent toutes les deux",

  // Groups Overview
  groupsOverviewTitle: "Aperçu des groupes",
  groupsOverviewSubtitle:
    "Afficher les statistiques détaillées pour chaque équipe ou groupe",
  downloadDailyEffectif: "Télécharger le quotidien Effectif",
  teamEncargado: "Équipe/Encargado",
  totalHoursLabel: "Heures totales",
  workingDaysLabel: "Jours travaillés",
  totalRecords: "Enregistrements totaux",
  avgHoursPerDay: "Heures moyennes/jour",
  averageWorkerUtilization: "Utilisation moyenne des travailleurs",
  noGroupsFound2:
    "Aucun groupe trouvé. Téléchargez les données de pointage pour commencer.",
  downloadDailyEffectifModal: "Télécharger le quotidien Effectif",
  searchGroups: "Groupes de recherche",
  searchByGroupName: "Rechercher par nom de groupe...",
  selectGroups: "Sélectionner les groupes",
  available: "disponible",
  selectAll: "Sélectionner tout",
  dateRangeFor: "Plage de dates pour",
  startDate: "Date de début",
  endDate: "Date de fin",
  allPeriods: "Tous les périodes",
  selectAtLeastOneGroup: "Veuillez sélectionner au moins un groupe",
  noGroupsMatchSearch: "Aucun groupe ne correspond à vos critères de recherche",
  summary: "Résumé",
  groupSelected: "groupe sélectionné",
  groupsSelected: "groupes sélectionnés",
  downloadEffectif: "Télécharger Effectif",
  noDataFoundForSelectedGroups:
    "Aucune donnée trouvée pour les groupes et la plage de dates sélectionnés",
  loadingGroupsData: "Chargement des données des groupes...",

  // Status messages
  processing: "Traitement...",
  failedToDelete: "Échec de la suppression",
  failedToExport: "Échec de l'exportation",
  failedToUpload: "Échec du téléchargement",
  failedToExportEffectif: "Impossible d'exporter les données d'effectif",

  // Additional labels
  id: "ID",
  name: "Nom",
  date: "Date",
  hours: "Heures",
  matricule: "Matricule",

  // Worker Search
  workerSearchTitle: "Recherche de travailleurs",
  workerSearchSubtitle:
    "Trouvez les travailleurs et consultez leur historique de présence",
  searchByMatriculeOrName: "Rechercher par matricule ou nom",
  enterWorkerIdOrName: "Entrez l'ID ou le nom du travailleur...",
  clear: "Effacer",
  noWorkersFound: "Aucun travailleur trouvé",
  noWorkersMatching: "Aucun travailleur ne correspond à",
  groupsAssigned: "Groupes assignés",
  workingDays: "Jours travaillés",
  avgHoursPerDay: "Heures moyennes par jour",
  attendanceRecords: "Enregistrements de présence",
  previous: "Précédent",
  next: "Suivant",
  pageOf: "Page",
  of: "de",
  showingOf: "Affichage",
  workers: "travailleurs",
  downloading: "Téléchargement...",
  searchingWorkers: "Recherche de travailleurs...",
  loadingWorkers: "Chargement des travailleurs...",

  // Edit and Attendance
  edit: "Éditer",
  attendance: "Présence",
  editWorker: "Éditer le travailleur",
  editWorkerDetails: "Modifier les détails du travailleur",
  manageAttendance: "Gérer la présence",
  addAttendance: "Ajouter une présence",
  editAttendance: "Éditer la présence",
  deleteAttendance: "Supprimer la présence",
  workerName: "Nom du travailleur",
  workerId: "ID du travailleur (Matricule)",
  group: "Groupe",
  dateLabel: "Date",
  hoursLabel: "Heures",
  save: "Enregistrer",
  delete: "Supprimer",
  confirm: "Confirmer",
  selectDate: "Sélectionner la date",
  attendanceAdded: "Présence ajoutée avec succès",
  attendanceUpdated: "Présence mise à jour avec succès",
  attendanceDeleted: "Présence supprimée avec succès",
  workerUpdated: "Travailleur mis à jour avec succès",
  error: "Erreur",
  success: "Succès",
  close: "Fermer",
  addNewAttendance: "Ajouter une nouvelle présence",
  attendanceRecordsList: "Liste des enregistrements de présence",
  noAttendanceRecords: "Aucun enregistrement de présence trouvé",
  selectGroup: "Sélectionner ou taper un groupe",

  // Reports
  reports: "Rapports",
  reportsDesc: "Générer des rapports par travailleur",
  workerReportTitle: "Rapport de travailleur",
  workerReportSubtitle: "Rapport détaillé des heures et jours travaillés par travailleur",
  daysWorked: "Jours travaillés",
  totalDays: "Total des jours",
  totalHoursWorked: "Total des heures",
  incompleteDays: "Jours < 8h",
  convertToPdf: "Convertir en PDF",
  allWorkersReport: "Rapport de tous les travailleurs",
  generatingPdf: "Génération du PDF...",

  // Language selection
  selectLanguage: "Sélectionner la langue",
  selectLanguageForPdf: "Sélectionnez la langue du rapport PDF",
  french: "Français",
  arabic: "العربية",

  // Arabic translations
  ar_daysWorked: "أيام عمل",
  ar_totalDays: "إجمالي الأيام",
  ar_totalHoursLabel: "إجمالي الساعات",
  ar_incompleteDays: "أيام ناقصة",
  ar_workerReportTitle: "تقرير العامل",
  ar_period: "الفترة",
  ar_to: "إلى",
  ar_statisticsSummary: "ملخص الإحصائيات",
  ar_attendanceDetails: "تفاصيل الحضور",
  ar_date: "التاريخ",
  ar_group: "المجموعة",
  ar_hours: "الساعات",
};
