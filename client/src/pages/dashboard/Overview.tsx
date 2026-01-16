import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAppointments } from "@/hooks/use-appointments";
import { useOrders } from "@/hooks/use-orders";
import { useEnquiries } from "@/hooks/use-enquiries";
import { CalendarDays, ShoppingBag, MessageSquare, TrendingUp, Clock } from "lucide-react";
import { format } from "date-fns";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";

export default function DashboardOverview() {
  const { data: appointments } = useAppointments();
  const { data: orders } = useOrders();
  const { data: enquiries } = useEnquiries();

  const today = new Date();
  const todayAppointments = appointments?.filter(a => 
    new Date(a.date).toDateString() === today.toDateString()
  ) || [];

  const pendingOrders = orders?.filter(o => o.status !== "delivered") || [];
  const unreadEnquiries = enquiries?.filter(e => !e.isRead) || [];

  const stats = [
    {
      title: "Today's Appointments",
      value: todayAppointments.length,
      icon: CalendarDays,
      color: "bg-blue-500",
      subtext: "Scheduled for today"
    },
    {
      title: "Active Orders",
      value: pendingOrders.length,
      icon: ShoppingBag,
      color: "bg-purple-500",
      subtext: "In production pipeline"
    },
    {
      title: "New Enquiries",
      value: unreadEnquiries.length,
      icon: MessageSquare,
      color: "bg-orange-500",
      subtext: "Requires response"
    }
  ];

  // Dummy data for chart
  const orderData = [
    { name: 'Mon', orders: 4 },
    { name: 'Tue', orders: 7 },
    { name: 'Wed', orders: 5 },
    { name: 'Thu', orders: 12 },
    { name: 'Fri', orders: 8 },
  ];

  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard Overview</h1>
        <p className="text-muted-foreground mt-1">Welcome back! Here's what's happening today.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3 mb-8">
        {stats.map((stat, i) => (
          <Card key={i} className="border-none shadow-md hover:shadow-lg transition-shadow">
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">{stat.title}</p>
                <div className="text-4xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground mt-2">{stat.subtext}</p>
              </div>
              <div className={`h-12 w-12 rounded-xl ${stat.color} flex items-center justify-center text-white shadow-lg shadow-black/10`}>
                <stat.icon className="h-6 w-6" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Appointments List */}
        <Card className="col-span-2 shadow-md border-none">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              Upcoming Appointments
            </CardTitle>
          </CardHeader>
          <CardContent>
            {todayAppointments.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No appointments scheduled for today.
              </div>
            ) : (
              <div className="space-y-4">
                {todayAppointments.slice(0, 5).map(apt => (
                  <div key={apt.id} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="flex gap-4 items-center">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                        {apt.customerName.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold">{apt.customerName}</p>
                        <p className="text-sm text-muted-foreground capitalize">{apt.serviceType}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-primary">{format(new Date(apt.date), "h:mm a")}</p>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        apt.status === "confirmed" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                      }`}>
                        {apt.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Mini Chart */}
        <Card className="shadow-md border-none bg-primary text-primary-foreground">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <TrendingUp className="h-5 w-5" />
              Weekly Orders
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[200px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={orderData}>
                  <XAxis dataKey="name" stroke="#ffffff80" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'white', borderRadius: '8px', border: 'none' }}
                    cursor={{ fill: 'rgba(255,255,255,0.1)' }}
                  />
                  <Bar dataKey="orders" radius={[4, 4, 0, 0]}>
                    {orderData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill="rgba(255,255,255,0.8)" />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
