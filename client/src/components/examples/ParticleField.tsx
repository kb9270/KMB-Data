import ParticleField from '../ParticleField';

export default function ParticleFieldExample() {
  return (
    <div className="relative bg-navy-950 h-96">
      <ParticleField />
      <div className="relative z-10 flex items-center justify-center h-full">
        <p className="text-white text-2xl">Champ de particules</p>
      </div>
    </div>
  );
}
