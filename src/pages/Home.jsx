"use client";

import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { CalendarDays } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";

export default function Home() {
  const [date, setDate] = useState(new Date());

  // To'lov sanalari (example)
  const paymentDates = ["2024-10-01", "2024-10-08", "2024-10-22", "2024-10-29"];

  const payments = [
    { name: "Avazbek Jahongirov", amount: "UZS 1 000 000" },
    { name: "Otabek Sulaymonov", amount: "UZS 1 000 000" },
  ];

  const formatDate = (d) => d.toISOString().split("T")[0];

  return (
    <div className="flex w-full items-center justify-between p-5">
      <div className="flex items-center gap-3">
        <Avatar>
          <AvatarImage src="" />
          <AvatarFallback>R</AvatarFallback>
        </Avatar>
        <h1 className="font-bold text-xl">Rozimurodov Rozimuhammad</h1>
      </div>

      <Sheet>
        <SheetTrigger asChild>
          <Button
            size="icon"
            variant="outline"
            className="flex items-center justify-center cursor-pointer"
          >
            <CalendarDays />
          </Button>
        </SheetTrigger>

        <SheetContent className="w-full px-4 sm:max-w-md">
          <SheetHeader>
            <h2 className="text-lg font-semibold">Kalendar</h2>
          </SheetHeader>

          {/* Oylik jami */}
          <div className="flex items-center justify-between my-3">
            <h3 className="text-lg font-medium">
              {date.toLocaleString("default", { month: "long" })},{" "}
              {date.getFullYear()}
            </h3>
            <p className="text-sm">
              <span className="text-gray-500">Oylik jami:</span>{" "}
              <span className="font-bold text-lg">50 125 000</span>{" "}
              <span className="text-gray-500">so‘m</span>
            </p>
          </div>

          {/* Calendar */}
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            className="rounded-md w-full border"
            components={{
              DayContent: ({ date: day }) => {
                const isPayment = paymentDates.includes(formatDate(day));
                return (
                  <div className="relative flex items-center justify-center w-full h-full">
                    {isPayment && (
                      <span className="absolute top-1 left-1 w-2 h-2 bg-green-500 rounded-full"></span>
                    )}
                    {day.getDate()}
                  </div>
                );
              },
            }}
          />

          {/* To‘lovlar */}
          <div className="bg-gray-100 p-3 rounded-lg mt-4">
            <p className="font-medium mb-2">
              {date.getDate()}{" "}
              {date.toLocaleString("default", { month: "long" })} kuni to‘lov
              kutilmoqda
            </p>
            {payments.map((p, idx) => (
              <div key={idx} className="bg-white p-3 rounded-lg mb-2 shadow-sm">
                <p className="font-medium">{p.name}</p>
                <p className="text-gray-600">{p.amount}</p>
              </div>
            ))}
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
