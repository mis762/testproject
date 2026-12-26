"use client";

import { useMemo, useState } from "react";
import { Camera, Clock3, LogIn, LogOut, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type ClockState = {
  clockIn?: string;
  clockOut?: string;
};

export function AttendanceClock() {
  const [clockState, setClockState] = useState<ClockState>({});

  const status = useMemo(() => {
    if (clockState.clockOut) return "Day closed";
    if (clockState.clockIn) return "Clocked in";
    return "Not clocked in";
  }, [clockState]);

  function formatNow() {
    return new Intl.DateTimeFormat("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    }).format(new Date());
  }

  return (
    <Card className="border-primary/25">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between gap-3">
          <CardTitle className="flex items-center gap-2">
            <Clock3 className="h-5 w-5 text-primary" />
            Attendance Clock
          </CardTitle>
          <Badge className="bg-primary/10 text-primary">{status}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-3 text-sm">
          <div className="flex items-center justify-between rounded-md border p-3">
            <span className="text-muted-foreground">Clock In</span>
            <span className="font-semibold">{clockState.clockIn ?? "--:--"}</span>
          </div>
          <div className="flex items-center justify-between rounded-md border p-3">
            <span className="text-muted-foreground">Clock Out</span>
            <span className="font-semibold">{clockState.clockOut ?? "--:--"}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <Button
            onClick={() => setClockState({ clockIn: formatNow() })}
            disabled={Boolean(clockState.clockIn && !clockState.clockOut)}
          >
            <LogIn className="h-4 w-4" />
            Clock In
          </Button>
          <Button
            variant="secondary"
            onClick={() =>
              setClockState((current) => ({
                clockIn: current.clockIn ?? formatNow(),
                clockOut: formatNow()
              }))
            }
            disabled={!clockState.clockIn || Boolean(clockState.clockOut)}
          >
            <LogOut className="h-4 w-4" />
            Clock Out
          </Button>
        </div>

        <div className="grid gap-2 text-sm text-muted-foreground">
          <p className="flex gap-2">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            GPS and 200 meter office radius check will be saved after Supabase setup.
          </p>
          <p className="flex gap-2">
            <Camera className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            Selfie capture is part of the attendance module scope.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
