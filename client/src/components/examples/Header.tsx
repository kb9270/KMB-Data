import Header from '../Header';

export default function HeaderExample() {
  return (
    <div className="h-screen">
      <Header />
      <div className="pt-20 p-8">
        <h1 className="text-2xl">Content below header</h1>
      </div>
    </div>
  );
}
