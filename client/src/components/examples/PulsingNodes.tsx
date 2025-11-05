import PulsingNodes from '../PulsingNodes';

export default function PulsingNodesExample() {
  return (
    <div className="relative bg-navy-950 h-96">
      <PulsingNodes />
      <div className="relative z-10 flex items-center justify-center h-full">
        <p className="text-white text-2xl">Nœuds pulsants</p>
      </div>
    </div>
  );
}
