import ConnectionsAnimation from '../ConnectionsAnimation';

export default function ConnectionsAnimationExample() {
  return (
    <div className="relative bg-navy-950 h-96">
      <ConnectionsAnimation />
      <div className="relative z-10 flex items-center justify-center h-full">
        <p className="text-white text-2xl">Animations de connexions</p>
      </div>
    </div>
  );
}
