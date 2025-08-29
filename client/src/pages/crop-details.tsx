import { useQuery } from "@tanstack/react-query";
import { useRoute } from "wouter";
import { ArrowLeft, Calendar, MapPin, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";

export default function CropDetails() {
  const [, params] = useRoute("/crop/:id");
  const cropId = params?.id;

  const { data: crop, isLoading } = useQuery<any>({
    queryKey: ["/api/crops", cropId],
    enabled: !!cropId
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!crop) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Crop Not Found</h1>
          <Link href="/">
            <Button>Back to Dashboard</Button>
          </Link>
        </div>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "healthy": return "crop-status-healthy";
      case "warning": return "crop-status-warning";
      case "critical": return "crop-status-critical";
      default: return "crop-status-healthy";
    }
  };

  const healthMetrics = [
    { label: "Growth Progress", value: crop.growthProgress || 85, color: "bg-accent" },
    { label: "Soil Moisture", value: crop.soilMoisture || 72, color: "bg-blue-500" },
    { label: "Nutrient Level", value: crop.nutrientLevel || 91, color: "bg-green-500" },
    { label: "Pest Risk", value: crop.pestRisk || 15, color: "bg-yellow-500" }
  ];

  const careInstructions = [
    {
      title: "Daily Watering",
      description: "Water plants early morning, ensure soil stays consistently moist but not waterlogged.",
      frequency: "Every morning at 7:00 AM",
      completed: true
    },
    {
      title: "Pruning",
      description: "Remove lower leaves and side shoots to encourage upward growth and fruit development.",
      frequency: "Weekly on Fridays",
      completed: true
    },
    {
      title: "Fertilizer Application",
      description: "Apply balanced liquid fertilizer. Next application due in 3 days.",
      frequency: "Every 2 weeks",
      completed: false
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <Link href="/">
              <Button variant="ghost" size="sm" className="mr-4" data-testid="button-back">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <h1 className="text-xl font-bold text-foreground">AgriNext - Crop Details</h1>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="text-sm text-muted-foreground mb-6">
          <Link href="/" className="hover:text-foreground">Dashboard</Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">Crops</span>
          <span className="mx-2">/</span>
          <span className="text-foreground" data-testid="text-crop-name">{crop.name}</span>
        </nav>

        {/* Crop Header */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-1">
                {crop.imageUrl ? (
                  <img 
                    src={crop.imageUrl} 
                    alt={crop.name} 
                    className="w-full h-64 object-cover rounded-lg"
                    data-testid="img-crop"
                  />
                ) : (
                  <div className="w-full h-64 bg-muted rounded-lg flex items-center justify-center">
                    <span className="text-muted-foreground">No image available</span>
                  </div>
                )}
              </div>
              
              <div className="lg:col-span-2">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h1 className="text-3xl font-bold text-foreground mb-2" data-testid="text-crop-title">
                      {crop.name}
                    </h1>
                    {crop.variety && (
                      <p className="text-muted-foreground" data-testid="text-crop-variety">{crop.variety}</p>
                    )}
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(crop.status)}`} data-testid="text-crop-status">
                    {crop.status.charAt(0).toUpperCase() + crop.status.slice(1)}
                  </span>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div>
                    <p className="text-sm text-muted-foreground flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      Location
                    </p>
                    <p className="font-medium text-foreground" data-testid="text-crop-location">{crop.location}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      Planted Date
                    </p>
                    <p className="font-medium text-foreground" data-testid="text-crop-planted">
                      {new Date(crop.plantedDate).toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      Expected Harvest
                    </p>
                    <p className="font-medium text-foreground" data-testid="text-crop-harvest">
                      {crop.expectedHarvestDate ? new Date(crop.expectedHarvestDate).toLocaleDateString() : "TBD"}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground flex items-center">
                      <DollarSign className="w-4 h-4 mr-1" />
                      Market Value
                    </p>
                    <p className="font-medium text-foreground" data-testid="text-crop-value">
                      ${crop.marketValue || "0.00"}/kg
                    </p>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <Button data-testid="button-log-activity">
                    Log Activity
                  </Button>
                  <Button variant="outline" data-testid="button-view-history">
                    View History
                  </Button>
                  <Button variant="outline" data-testid="button-generate-report">
                    Generate Report
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Metrics and Analysis */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Health Metrics */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-6">Health Metrics</h3>
              
              <div className="space-y-4">
                {healthMetrics.map((metric) => (
                  <div key={metric.label}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-muted-foreground">{metric.label}</span>
                      <span className="text-sm font-medium text-foreground" data-testid={`text-metric-${metric.label.toLowerCase().replace(/\s+/g, '-')}`}>
                        {metric.value}%
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className={`${metric.color} rounded-full h-2`} 
                        style={{ width: `${metric.value}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-accent/10 rounded-lg">
                <p className="text-sm text-accent-foreground">
                  <strong>Health Status:</strong> {crop.status === "healthy" ? "Excellent" : "Needs Attention"}. 
                  {crop.status === "healthy" 
                    ? " Plants are showing strong growth with optimal nutrient uptake. Continue current care routine."
                    : " Monitor closely and follow care instructions below."
                  }
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Care Instructions */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-6">Care Instructions</h3>
              
              <div className="space-y-4">
                {careInstructions.map((instruction, index) => (
                  <div key={index} className="flex items-start space-x-3" data-testid={`instruction-${index}`}>
                    <div className={`w-6 h-6 ${instruction.completed ? "bg-accent/10" : "bg-yellow-100"} rounded-full flex items-center justify-center mt-0.5`}>
                      <div className={`w-3 h-3 ${instruction.completed ? "text-accent" : "text-yellow-600"}`}>
                        ✓
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{instruction.title}</p>
                      <p className="text-sm text-muted-foreground">{instruction.description}</p>
                      <p className="text-xs text-muted-foreground mt-1">{instruction.frequency}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Button className="w-full mt-6" data-testid="button-schedule-care">
                Schedule Care Tasks
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
