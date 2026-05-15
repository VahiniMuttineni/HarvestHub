import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface FarmerData {
  id: string;
  name: string;
  email: string;
  pastCrops: Array<{
    cropName: string;
    season: string;
    year: number;
    soilType: string;
    profit: number;
    yield: number;
    datePlanted: string;
  }>;
}

interface AuthContextType {
  isAuthenticated: boolean;
  farmer: FarmerData | null;
  login: (email: string, name: string) => void;
  logout: () => void;
  addCropRecord: (crop: FarmerData['pastCrops'][0]) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [farmer, setFarmer] = useState<FarmerData | null>(null);

  useEffect(() => {
    const savedAuth = localStorage.getItem('harvestHub_auth');
    if (savedAuth) {
      const authData = JSON.parse(savedAuth);
      setIsAuthenticated(true);
      setFarmer(authData);
    }
  }, []);

  const addInitialCrops = (farmerData: FarmerData) => {
    if (farmerData.pastCrops.length === 0) {
      const initialCrops = [
        { cropName: "Rice", season: "Kharif", year: 2023, soilType: "Clay", profit: 45000, yield: 3.2, datePlanted: "2023-06-15" },
        { cropName: "Wheat", season: "Rabi", year: 2022, soilType: "Loamy", profit: 38000, yield: 2.8, datePlanted: "2022-11-20" },
        { cropName: "Cotton", season: "Kharif", year: 2022, soilType: "Sandy", profit: 52000, yield: 1.8, datePlanted: "2022-05-10" }
      ];
      return { ...farmerData, pastCrops: initialCrops };
    }
    return farmerData;
  };

  const login = (email: string, name: string) => {
    const existingFarmer = localStorage.getItem(`farmer_${email}`);
    let farmerData: FarmerData;

    if (existingFarmer) {
      farmerData = JSON.parse(existingFarmer);
    } else {
      farmerData = {
        id: Date.now().toString(),
        name,
        email,
        pastCrops: []
      };
      farmerData = addInitialCrops(farmerData);
      localStorage.setItem(`farmer_${email}`, JSON.stringify(farmerData));
    }

    setFarmer(farmerData);
    setIsAuthenticated(true);
    localStorage.setItem('harvestHub_auth', JSON.stringify(farmerData));
  };

  const logout = () => {
    setIsAuthenticated(false);
    setFarmer(null);
    localStorage.removeItem('harvestHub_auth');
  };

  const addCropRecord = (crop: FarmerData['pastCrops'][0]) => {
    if (!farmer) return;
    
    const updatedFarmer = {
      ...farmer,
      pastCrops: [...farmer.pastCrops, crop]
    };
    
    setFarmer(updatedFarmer);
    localStorage.setItem(`farmer_${farmer.email}`, JSON.stringify(updatedFarmer));
    localStorage.setItem('harvestHub_auth', JSON.stringify(updatedFarmer));
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, farmer, login, logout, addCropRecord }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};