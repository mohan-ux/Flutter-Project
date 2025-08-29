import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sun, Cloud, CloudRain, RotateCcw } from "lucide-react";

export default function WeatherWidget() {
  const { data: weather, isLoading, refetch } = useQuery<any>({
    queryKey: ["/api/weather", "location=Springfield, IL"]
  });

  const getWeatherIcon = (condition: string) => {
    switch (condition.toLowerCase()) {
      case "sunny":
      case "clear":
        return Sun;
      case "cloudy":
      case "partly cloudy":
        return Cloud;
      case "rainy":
      case "rain":
        return CloudRain;
      default:
        return Sun;
    }
  };

  const getWeatherGradient = (condition: string) => {
    switch (condition.toLowerCase()) {
      case "sunny":
      case "clear":
        return "from-yellow-400 to-orange-500";
      case "cloudy":
      case "partly cloudy":
        return "from-gray-400 to-gray-600";
      case "rainy":
      case "rain":
        return "from-blue-400 to-blue-600";
      default:
        return "from-yellow-400 to-orange-500";
    }
  };

  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="animate-pulse">
            <div className="h-4 bg-muted rounded w-1/2 mb-4"></div>
            <div className="h-20 bg-muted rounded-full w-20 mx-auto mb-4"></div>
            <div className="h-8 bg-muted rounded w-1/3 mx-auto mb-2"></div>
            <div className="h-4 bg-muted rounded w-1/4 mx-auto"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!weather) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-foreground mb-4">Weather Today</h3>
            <p className="text-muted-foreground">Weather data unavailable</p>
            <Button 
              variant="outline" 
              size="sm" 
              className="mt-4"
              onClick={() => refetch()}
              data-testid="button-refresh-weather"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Retry
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  const WeatherIcon = getWeatherIcon(weather.condition);
  const gradientClass = getWeatherGradient(weather.condition);

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Weather Today</h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => refetch()}
            className="text-muted-foreground hover:text-foreground"
            data-testid="button-refresh-weather"
          >
            <RotateCcw className="w-5 h-5" />
          </Button>
        </div>

        <div className="text-center mb-6">
          <div className={`w-20 h-20 bg-gradient-to-br ${gradientClass} rounded-full flex items-center justify-center mx-auto mb-3`}>
            <WeatherIcon className="w-10 h-10 text-white" />
          </div>
          <h4 className="text-3xl font-bold text-foreground" data-testid="text-temperature">
            {weather.temperature}°C
          </h4>
          <p className="text-muted-foreground" data-testid="text-condition">{weather.condition}</p>
          <p className="text-sm text-muted-foreground" data-testid="text-location">{weather.location}</p>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Humidity</span>
            <span className="text-sm font-medium text-foreground" data-testid="text-humidity">
              {weather.humidity}%
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Wind Speed</span>
            <span className="text-sm font-medium text-foreground" data-testid="text-wind-speed">
              {weather.windSpeed} km/h
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">UV Index</span>
            <span className="text-sm font-medium text-foreground" data-testid="text-uv-index">
              {weather.uvIndex}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Rainfall</span>
            <span className="text-sm font-medium text-foreground" data-testid="text-rainfall">
              {weather.rainfall} mm
            </span>
          </div>
        </div>

        <div className="mt-6 p-3 bg-accent/10 rounded-lg">
          <p className="text-sm text-accent-foreground">
            <strong>Farm Tip:</strong> {
              weather.condition.toLowerCase().includes("sunny") 
                ? "Perfect weather for irrigation. Consider watering your crops this afternoon."
                : weather.condition.toLowerCase().includes("rain")
                ? "Good natural irrigation today. Monitor soil moisture levels."
                : "Check your crop protection and plan indoor activities if needed."
            }
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
