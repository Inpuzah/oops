import MetricCard from './components/MetricCard';
import TemperatureControl from './components/TemperatureControl';
import LightControl from './components/LightControl';
import BlindsControl from './components/BlindsControl';
import AccessLogCard from './components/AccessLogCard';

export default function Home() {
  // Mock data for RFID access log
  const accessEntries = [
    { id: '1', name: 'John Doe', location: 'Front Door', timestamp: '14:32:15', status: 'granted' as const },
    { id: '2', name: 'Jane Smith', location: 'Garage', timestamp: '13:45:22', status: 'granted' as const },
    { id: '3', name: 'Unknown', location: 'Back Door', timestamp: '12:18:33', status: 'denied' as const },
    { id: '4', name: 'Alice Johnson', location: 'Front Door', timestamp: '11:05:48', status: 'granted' as const },
  ];

  return (
    <div className="min-h-screen bg-[#0f1419] text-gray-200 p-6">
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-cyan-400 mb-2">Smart Home Portal</h1>
        <p className="text-gray-400">Automation & Control Center</p>
      </header>

      {/* Energy & Resource Metrics */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold text-gray-300 mb-4">Energy & Resources</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricCard 
            title="Electricity Usage"
            value={3.2}
            unit="kWh"
            icon="⚡"
            percentage={45}
            status="active"
          />
          <MetricCard 
            title="Water Usage"
            value={145}
            unit="L"
            icon="💧"
            percentage={28}
            status="active"
          />
          <MetricCard 
            title="Solar Generation"
            value={4.8}
            unit="kWh"
            icon="☀️"
            percentage={85}
            status="active"
          />
          <MetricCard 
            title="Energy Cost Today"
            value="$12.45"
            icon="💰"
            status="active"
          />
        </div>
      </section>

      {/* Climate Control */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold text-gray-300 mb-4">Climate Control</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <TemperatureControl 
            location="Living Room"
            currentTemp={22.5}
            targetTemp={23.0}
            humidity={45}
          />
          <TemperatureControl 
            location="Bedroom"
            currentTemp={20.0}
            targetTemp={20.5}
            humidity={48}
          />
          <TemperatureControl 
            location="Office"
            currentTemp={21.5}
            targetTemp={22.0}
            humidity={42}
          />
        </div>
      </section>

      {/* Lighting & Blinds */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold text-gray-300 mb-4">Lighting & Blinds</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <LightControl room="Living Room" initialBrightness={80} isOn={true} />
          <LightControl room="Kitchen" initialBrightness={100} isOn={true} />
          <LightControl room="Bedroom" initialBrightness={30} isOn={false} />
          <LightControl room="Bathroom" initialBrightness={65} isOn={true} />
          
          <BlindsControl location="Living Room" initialPosition={75} />
          <BlindsControl location="Bedroom" initialPosition={0} />
          <BlindsControl location="Office" initialPosition={50} />
          <BlindsControl location="Kitchen" initialPosition={100} />
        </div>
      </section>

      {/* Access Control */}
      <section>
        <AccessLogCard entries={accessEntries} />
      </section>
    </div>
  );
}
