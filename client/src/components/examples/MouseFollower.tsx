import MouseFollower from '../MouseFollower';

export default function MouseFollowerExample() {
  return (
    <div className="h-96 bg-navy-950 flex items-center justify-center">
      <MouseFollower />
      <p className="text-white text-2xl">Bougez votre souris</p>
    </div>
  );
}
