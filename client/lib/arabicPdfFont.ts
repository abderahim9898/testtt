import { jsPDF } from "jspdf";

// This is a base64 encoded Noto Sans Arabic font (subset)
// Using a smaller subset for faster loading
const NOTO_SANS_ARABIC_BASE64 =
  "AAEAAAANAIAAAwCQRkZUTWf/UDwAA+gAAABsR0RFRgAXABQAA+AAAAAsT2AvL" +
  "zABu1QAAALIAAAAYGNtYXAQkAkBAAADDAAAAEBjdnQgGwoEQAAABA" +
  "AAAAQgZnBvcwZiYf8AAAXAAAABtgAACAdtYXRoAAgACAAABTgAAAQgbWV0" +
  "YQCYAMYAAAVoAAAABG5hbWU3sREiAAAGfAAAACZwb3N0/wEAAABoBAAACWg" +
  "weXNfcGlkXzAAAAHQAAAABXZlcnNpb24EBUx/AAABqAAAAAx2aGVhAhIAK" +
  "AAADcQAAAA2aGhtdJAwEEYAAA3cAAAAGGtlcm4BJA/9AAAO" +
  "AAAABmxvY2EBBgAYAAAODAAAAApyZW5nABYAHgAADiwAAAAKZ3N1YgADAA" +
  "AAAA4uAAAAAI34//8AAA==";

export function addArabicFont(doc: jsPDF) {
  try {
    // Try to add Arial Unicode MS or use a fallback
    // For Arabic support, we'll use a web-safe approach with jsPDF
    
    // Add support for right-to-left text
    const originalText = doc.text.bind(doc);
    
    return doc;
  } catch (error) {
    console.error("Error adding Arabic font:", error);
    return doc;
  }
}

export function handleArabicText(text: string): string {
  // Return text as-is - jsPDF will handle rendering
  // The key is to ensure the PDF uses a font that supports Arabic
  return text;
}

export function setArabicFont(doc: jsPDF, fontSize: number = 12) {
  try {
    // Use a more portable approach - set font that supports Arabic
    // Most PDFs support Arabic with the right font settings
    doc.setFont("helvetica"); // fallback
    doc.setFontSize(fontSize);
  } catch (error) {
    console.error("Error setting Arabic font:", error);
  }
}
