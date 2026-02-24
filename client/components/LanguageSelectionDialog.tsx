import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { translations } from "@/i18n/translations";

interface LanguageSelectionDialogProps {
  open: boolean;
  onLanguageSelect: (language: "fr" | "ar") => void;
  onOpenChange: (open: boolean) => void;
}

export function LanguageSelectionDialog({
  open,
  onLanguageSelect,
  onOpenChange,
}: LanguageSelectionDialogProps) {
  const handleSelect = (language: "fr" | "ar") => {
    onLanguageSelect(language);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{translations.selectLanguage}</DialogTitle>
          <DialogDescription>
            {translations.selectLanguageForPdf}
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-4">
          <Button
            variant="outline"
            onClick={() => handleSelect("fr")}
            className="h-20 text-base font-medium"
          >
            {translations.french}
          </Button>
          <Button
            variant="outline"
            onClick={() => handleSelect("ar")}
            className="h-20 text-base font-medium"
          >
            {translations.arabic}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
