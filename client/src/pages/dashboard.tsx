import { useQuery } from "@tanstack/react-query";
import NavigationHeader from "@/components/navigation-header";
import WeatherWidget from "@/components/weather-widget";
import CropsSection from "@/components/crops-section";
import MarketplaceSection from "@/components/marketplace-section";
import { useAuth } from "@/App";
import { Activity, CheckCircle, DollarSign, Clock } from "lucide-react";

export default function Dashboard() {
  const { user } = useAuth();

  const { data: crops = [] } = useQuery<any[]>({
    queryKey: ["/api/crops", `userId=${user?.id}`],
    enabled: !!user?.id
  });

  const { data: orders = [] } = useQuery<any[]>({
    queryKey: ["/api/orders", `userId=${user?.id}`],
    enabled: !!user?.id
  });

  const { data: activities = [] } = useQuery<any[]>({
    queryKey: ["/api/activities", `userId=${user?.id}`],
    enabled: !!user?.id
  });

  const activeCrops = crops.length;
  const healthyCrops = crops.filter((crop: any) => crop.status === "healthy").length;
  const pendingOrders = orders.filter((order: any) => order.status === "pending").length;
  
  // Calculate mock revenue (in a real app, this would come from an API)
  const monthlyRevenue = orders
    .filter((order: any) => {
      const orderDate = new Date(order.createdAt);
      const now = new Date();
      return orderDate.getMonth() === now.getMonth() && orderDate.getFullYear() === now.getFullYear();
    })
    .reduce((total: number, order: any) => total + parseFloat(order.totalPrice || "0"), 0);

  const stats = [
    {
      title: "Active Crops",
      value: activeCrops,
      icon: Activity,
      color: "bg-accent/10 text-accent"
    },
    {
      title: "Healthy Plants",
      value: healthyCrops,
      icon: CheckCircle,
      color: "bg-green-100 text-green-600"
    },
    {
      title: "Revenue (Month)",
      value: `$${monthlyRevenue.toFixed(2)}`,
      icon: DollarSign,
      color: "bg-blue-100 text-blue-600"
    },
    {
      title: "Orders Pending",
      value: pendingOrders,
      icon: Clock,
      color: "bg-orange-100 text-orange-600"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">
            Good morning, <span data-testid="text-username">{user?.firstName || "Farmer"}!</span>
          </h2>
          <p className="text-muted-foreground">Here's what's happening on your farm today.</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => (
            <div key={stat.title} className="bg-card p-6 rounded-lg border border-border" data-testid={`card-stat-${stat.title.toLowerCase().replace(/\s+/g, '-')}`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold text-foreground" data-testid={`text-stat-${stat.title.toLowerCase().replace(/\s+/g, '-')}`}>
                    {stat.value}
                  </p>
                </div>
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Weather Section */}
          <div className="lg:col-span-1">
            <WeatherWidget />
          </div>

          {/* Crops and Marketplace Section */}
          <div className="lg:col-span-2 space-y-8">
            <CropsSection />
            <MarketplaceSection />
          </div>
        </div>

        {/* Recent Activities */}
        <div className="mt-8 bg-card rounded-lg border border-border p-6">
          <h3 className="text-lg font-semibold text-foreground mb-6">Recent Activities</h3>
          <div className="space-y-4">
            {activities.length === 0 ? (
              <p className="text-muted-foreground text-center py-8" data-testid="text-no-activities">
                No recent activities. Start by adding some crops or placing an order!
              </p>
            ) : (
              activities.slice(0, 5).map((activity: any) => (
                <div key={activity.id} className="flex items-center space-x-4" data-testid={`activity-${activity.id}`}>
                  <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-accent" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-foreground">{activity.description}</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(activity.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
