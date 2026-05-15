import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/AuthContext";
import { TrendingUp, Calendar, DollarSign, Sprout, LogOut } from "lucide-react";

export const FarmerDashboard = () => {
  const { farmer, logout, addCropRecord } = useAuth();

  if (!farmer) return null;

  const totalProfit = farmer.pastCrops.reduce((sum, crop) => sum + crop.profit, 0);
  const avgProfit = farmer.pastCrops.length > 0 ? totalProfit / farmer.pastCrops.length : 0;

  const addSampleCrop = () => {
    const sampleCrops = [
      { cropName: "Rice", season: "Kharif", year: 2023, soilType: "Clay", profit: 45000, yield: 3.2, datePlanted: "2023-06-15" },
      { cropName: "Wheat", season: "Rabi", year: 2023, soilType: "Loamy", profit: 38000, yield: 2.8, datePlanted: "2023-11-20" },
      { cropName: "Cotton", season: "Kharif", year: 2022, soilType: "Sandy", profit: 52000, yield: 1.8, datePlanted: "2022-05-10" }
    ];
    
    const randomCrop = sampleCrops[Math.floor(Math.random() * sampleCrops.length)];
    addCropRecord(randomCrop);
  };

  return (
    <div className="bg-gradient-to-br from-green-50 to-blue-50 p-6 rounded-lg mb-8">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Welcome back, {farmer.name}!</h2>
          <p className="text-gray-600">Here's your farming journey overview</p>
        </div>
        <Button onClick={logout} variant="outline" size="sm">
          <LogOut className="w-4 h-4 mr-2" />
          Logout
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Sprout className="w-4 h-4 text-green-600" />
              Total Crops
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{farmer.pastCrops.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-green-600" />
              Total Profit
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{totalProfit.toLocaleString()}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-green-600" />
              Avg Profit
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{Math.round(avgProfit).toLocaleString()}</div>
          </CardContent>
        </Card>
      </div>

      {farmer.pastCrops.length > 0 ? (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Past Crop Records
            </CardTitle>
            <CardDescription>Your farming history and profits</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {farmer.pastCrops.slice(-5).reverse().map((crop, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-white rounded-lg border">
                  <div className="flex items-center gap-3">
                    <div>
                      <h4 className="font-semibold">{crop.cropName}</h4>
                      <p className="text-sm text-gray-600">{crop.season} {crop.year} • {crop.soilType} soil</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant={crop.profit > 40000 ? "default" : "secondary"}>
                      ₹{crop.profit.toLocaleString()}
                    </Badge>
                    <p className="text-sm text-gray-600 mt-1">{crop.yield}t/ha</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="text-center py-8">
            <Sprout className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No crop records yet</h3>
            <p className="text-gray-600 mb-4">Start by getting crop recommendations below</p>
            <Button onClick={addSampleCrop} variant="outline">
              Add Sample Crop Record
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
};