import NetworkBackground from '../NetworkBackground';

export default function NetworkBackgroundExample() {
  return (
    <div className="relative bg-navy-950 h-96">
      <NetworkBackground />
      <div className="relative z-10 flex items-center justify-center h-full">
        <p className="text-white text-2xl">Background animé avec réseau de nœuds</p>
      </div>
    </div>
  );
}
