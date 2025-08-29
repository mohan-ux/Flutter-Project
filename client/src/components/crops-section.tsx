import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/App";
import { Link } from "wouter";
import { Calendar, MapPin } from "lucide-react";

export default function CropsSection() {
  const { user } = useAuth();

  const { data: crops = [], isLoading } = useQuery<any[]>({
    queryKey: ["/api/crops", `userId=${user?.id}`],
    enabled: !!user?.id
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "healthy": return "crop-status-healthy";
      case "warning": return "crop-status-warning";  
      case "critical": return "crop-status-critical";
      default: return "crop-status-healthy";
    }
  };

  const getDefaultImage = (cropName: string) => {
    const name = cropName.toLowerCase();
    if (name.includes("tomato")) {
      return "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200";
    } else if (name.includes("corn")) {
      return "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200";
    } else if (name.includes("lettuce")) {
      return "https://images.unsplash.com/photo-1540420773420-3366772f4999?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200";
    } else if (name.includes("carrot")) {
      return "https://images.unsplash.com/photo-1445282768818-728615cc910a?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200";
    }
    return "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200";
  };

  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-foreground">My Crops</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="border border-border rounded-lg p-4 animate-pulse">
                <div className="w-full h-32 bg-muted rounded-md mb-3"></div>
                <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-muted rounded w-1/2 mb-3"></div>
                <div className="flex justify-between">
                  <div className="h-3 bg-muted rounded w-1/4"></div>
                  <div className="h-3 bg-muted rounded w-1/4"></div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-foreground">My Crops</h3>
          <Button variant="ghost" size="sm" className="text-accent hover:text-accent/80" data-testid="button-view-all-crops">
            View All
          </Button>
        </div>

        {crops.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-muted-foreground mb-4">No crops planted yet.</p>
            <Button data-testid="button-add-crop">Add Your First Crop</Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {crops.slice(0, 4).map((crop: any) => (
              <Link key={crop.id} href={`/crop/${crop.id}`}>
                <div 
                  className="border border-border rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
                  data-testid={`card-crop-${crop.id}`}
                >
                  <img 
                    src={crop.imageUrl || getDefaultImage(crop.name)} 
                    alt={crop.name} 
                    className="w-full h-32 object-cover rounded-md mb-3"
                    data-testid={`img-crop-${crop.id}`}
                  />
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium text-foreground" data-testid={`text-crop-name-${crop.id}`}>
                      {crop.name}
                    </h4>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(crop.status)}`} data-testid={`text-crop-status-${crop.id}`}>
                      {crop.status.charAt(0).toUpperCase() + crop.status.slice(1)}
                    </span>
                  </div>
                  {crop.variety && crop.location && (
                    <p className="text-sm text-muted-foreground mb-3" data-testid={`text-crop-details-${crop.id}`}>
                      {crop.variety} - {crop.location}
                    </p>
                  )}
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground flex items-center">
                      <Calendar className="w-3 h-3 mr-1" />
                      Planted: <span className="ml-1" data-testid={`text-crop-planted-${crop.id}`}>
                        {new Date(crop.plantedDate).toLocaleDateString()}
                      </span>
                    </span>
                    {crop.expectedHarvestDate && (
                      <span className="text-muted-foreground flex items-center">
                        Harvest: <span className="ml-1" data-testid={`text-crop-harvest-${crop.id}`}>
                          {new Date(crop.expectedHarvestDate).toLocaleDateString()}
                        </span>
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
