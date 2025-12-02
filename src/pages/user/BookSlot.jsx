import { useState } from "react";
import { useNavigate } from "react-router";
import { Card, CardContent } from "../../components/ui/Card";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { Badge } from "../../components/ui/Badge";
import { Search, MapPin, Fuel, Navigation } from "lucide-react";

const mockPumps = [
  {
    id: 1,
    name: "Shell CNG Station",
    location: "Sector 18, Noida",
    distance: "2.3 km",
    status: "open",
    rating: 4.5,
  },
  {
    id: 2,
    name: "BP CNG Station",
    location: "Connaught Place, Delhi",
    distance: "5.7 km",
    status: "open",
    rating: 4.2,
  },
  {
    id: 3,
    name: "Indian Oil CNG",
    location: "Dwarka Sector 10, Delhi",
    distance: "8.1 km",
    status: "closed",
    rating: 4.0,
  },
  {
    id: 4,
    name: "HP CNG Station",
    location: "Rohini Sector 7, Delhi",
    distance: "12.5 km",
    status: "open",
    rating: 4.7,
  },
  {
    id: 5,
    name: "Adani CNG Pump",
    location: "Saket, Delhi",
    distance: "6.2 km",
    status: "open",
    rating: 4.3,
  },
];

function FindPumpPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPumps = mockPumps.filter(pump =>
    pump.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    pump.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-full bg-linear-to-br from-blue-50 to-green-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Find CNG Pump</h1>
          <p className="text-gray-600">Search for nearby CNG stations</p>
        </div>

        {/* Search Bar */}
        <Card className="rounded-2xl shadow-lg border-0 mb-6">
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Search by pump name or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 rounded-xl h-12"
              />
            </div>
          </CardContent>
        </Card>

        {/* Map Preview (Mock) */}
        <Card className="rounded-2xl shadow-lg border-0 mb-6 overflow-hidden">
          <div className="h-48 bg-gradient-to-br from-blue-100 to-green-100 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-12 h-12 text-[#2E7CF6] mx-auto mb-2" />
              <p className="text-gray-600">Map View</p>
              <p className="text-sm text-gray-500">Interactive map coming soon</p>
            </div>
          </div>
        </Card>

        {/* Pump List */}
        <div className="space-y-4">
          <h2 className="text-xl mb-4 font-semibold">Available Pumps ({filteredPumps.length})</h2>
          
          {filteredPumps.map((pump) => (
            <Card
              key={pump.id}
              className="rounded-2xl shadow-lg border-0 hover:shadow-xl transition-shadow"
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      pump.status === "open" 
                        ? "bg-gradient-to-br from-[#1AB759] to-[#2E7CF6]" 
                        : "bg-gray-300"
                    }`}>
                      <Fuel className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h3 className="text-lg">{pump.name}</h3>
                        <Badge
                          variant={pump.status === "open" ? "default" : "secondary"}
                          className={`rounded-full ${
                            pump.status === "open"
                              ? "bg-[#1AB759] hover:bg-[#1AB759]"
                              : "bg-gray-400"
                          }`}
                        >
                          {pump.status === "open" ? "Open" : "Closed"}
                        </Badge>
                      </div>
                      <div className="flex items-center text-sm text-gray-600 mb-2">
                        <MapPin className="w-4 h-4 mr-1" />
                        {pump.location}
                      </div>
                      <div className="flex items-center space-x-4 text-sm">
                        <div className="flex items-center text-gray-600">
                          <Navigation className="w-4 h-4 mr-1" />
                          {pump.distance}
                        </div>
                        <div className="text-yellow-500">
                          ★ {pump.rating}
                        </div>
                      </div>
                    </div>
                  </div>
                  <Button
                    onClick={() => navigate(`/user/slots/${pump.id}`)}
                    disabled={pump.status === "closed"}
                    className="rounded-xl bg-gradient-to-r from-[#1AB759] to-[#2E7CF6] hover:opacity-90 disabled:opacity-50"
                  >
                    View Slots
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

export default FindPumpPage
