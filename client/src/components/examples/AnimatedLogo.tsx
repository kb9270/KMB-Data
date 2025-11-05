import AnimatedLogo from '../AnimatedLogo';

export default function AnimatedLogoExample() {
  return (
    <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-12 flex items-center justify-center">
      <AnimatedLogo size={120} showText={true} animate={true} />
    </div>
  );
}
