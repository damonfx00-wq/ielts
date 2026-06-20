"use client";

import { useTestStore } from "../store/useTestStore";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";

export function ClearDataButton() {
  const { clearAllData } = useTestStore();

  const handleClear = () => {
    if (window.confirm("Are you sure you want to clear all data, including your API key? This cannot be undone.")) {
      clearAllData();
      // Optional: force reload to ensure absolutely pristine state, but Zustand should handle it nicely.
    }
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={handleClear}
      className="w-9 h-9 rounded-full relative overflow-hidden hover:bg-destructive hover:text-destructive-foreground transition-colors"
      title="Clear all data & API key"
    >
      <Trash2 className="h-4 w-4" />
      <span className="sr-only">Clear all data</span>
    </Button>
  );
}
