"use client";

import { useState } from "react";
import { BookingAssistant } from "@/components/sections/booking-assistant";
import { cn } from "@/lib/utils";

export function AssistantShell({ children }: { children: React.ReactNode }) {
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <div
        className={cn(
          "min-h-screen transition-all duration-300 ease-out",
          isAssistantOpen && "lg:pr-[430px]"
        )}
      >
        {children}
      </div>
      <BookingAssistant isOpen={isAssistantOpen} onOpenChange={setIsAssistantOpen} />
    </div>
  );
}
