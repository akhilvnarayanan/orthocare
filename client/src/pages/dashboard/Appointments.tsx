import { DashboardLayout } from "@/components/DashboardLayout";
import { useAppointments, useUpdateAppointmentStatus } from "@/hooks/use-appointments";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { useState } from "react";
import { Loader2, CheckCircle, XCircle, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function DashboardAppointments() {
  const { data: appointments, isLoading } = useAppointments();
  const updateStatus = useUpdateAppointmentStatus();
  const [date, setDate] = useState<Date | undefined>(new Date());

  const filteredAppointments = appointments?.filter(apt => 
    date && new Date(apt.date).toDateString() === date.toDateString()
  ).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()) || [];

  const handleStatusUpdate = (id: number, status: "confirmed" | "completed" | "cancelled") => {
    updateStatus.mutate({ id, status });
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col md:flex-row gap-8 h-[calc(100vh-140px)]">
        {/* Calendar Side */}
        <Card className="w-full md:w-auto h-fit shadow-md border-none">
          <CardHeader>
            <CardTitle>Schedule</CardTitle>
          </CardHeader>
          <CardContent className="p-0 flex justify-center pb-4">
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              className="rounded-md"
            />
          </CardContent>
        </Card>

        {/* List Side */}
        <Card className="flex-1 shadow-md border-none flex flex-col overflow-hidden">
          <CardHeader className="border-b bg-slate-50/50">
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Appointments</CardTitle>
                <p className="text-sm text-muted-foreground mt-1">
                  {date ? format(date, "EEEE, MMMM do, yyyy") : "Select a date"}
                </p>
              </div>
              <Badge variant="outline" className="px-3 py-1 text-sm bg-white">
                {filteredAppointments.length} Bookings
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="flex-1 overflow-y-auto p-6 space-y-4">
            {isLoading ? (
              <div className="flex justify-center p-8"><Loader2 className="animate-spin text-primary" /></div>
            ) : filteredAppointments.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground border-2 border-dashed rounded-xl">
                No appointments scheduled for this date.
              </div>
            ) : (
              filteredAppointments.map((apt) => (
                <div key={apt.id} className="group bg-white rounded-xl border p-4 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
                  <div className="flex gap-4">
                    <div className="h-14 w-14 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-medium shrink-0">
                      {format(new Date(apt.date), "HH:mm")}
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{apt.customerName}</h3>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Badge variant="secondary" className="capitalize">{apt.serviceType}</Badge>
                        <span>•</span>
                        <span>{apt.customerPhone}</span>
                      </div>
                      {apt.notes && (
                        <p className="text-sm text-muted-foreground mt-2 bg-slate-50 p-2 rounded-md border inline-block max-w-md">
                          "{apt.notes}"
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 w-full md:w-auto justify-end">
                    {apt.status === "pending" && (
                      <>
                        <Button 
                          size="sm" 
                          className="bg-green-600 hover:bg-green-700"
                          onClick={() => handleStatusUpdate(apt.id, "confirmed")}
                        >
                          <CheckCircle className="mr-1 h-4 w-4" /> Confirm
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                          onClick={() => handleStatusUpdate(apt.id, "cancelled")}
                        >
                          <XCircle className="mr-1 h-4 w-4" /> Decline
                        </Button>
                      </>
                    )}
                    {apt.status === "confirmed" && (
                      <Button 
                        size="sm" 
                        variant="default"
                        onClick={() => handleStatusUpdate(apt.id, "completed")}
                      >
                        Complete Appt
                      </Button>
                    )}
                    <div className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide
                      ${apt.status === 'confirmed' ? 'bg-green-100 text-green-700' : 
                        apt.status === 'completed' ? 'bg-blue-100 text-blue-700' : 
                        apt.status === 'cancelled' ? 'bg-red-100 text-red-700' : 
                        'bg-yellow-100 text-yellow-700'}`
                    }>
                      {apt.status}
                    </div>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
