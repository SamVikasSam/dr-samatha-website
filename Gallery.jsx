
export default function Gallery() {
  const images = [
    'https://images.unsplash.com/photo-1598970434795-0c54fe7c0642?auto=format&fit=crop&w=800&q=60',
    'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=60',
    'https://images.unsplash.com/photo-1588776814546-1ecf2f8b7a3a?auto=format&fit=crop&w=800&q=60',
    'https://images.unsplash.com/photo-1584516278426-4a2f2b6c7c6b?auto=format&fit=crop&w=800&q=60',
    'https://images.unsplash.com/photo-1542219550-8f1b1f0a98b6?auto=format&fit=crop&w=800&q=60',
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=60'
  ];
  return (
    <div className="container mx-auto px-4 sm:px-6 py-12">
      <h2 className="text-2xl font-bold text-pink-600 mb-6">Gallery</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {images.map((src, i) => (
          <div key={i} className="rounded-lg overflow-hidden shadow-lg bg-white">
            <img src={src} alt={`gallery-${i}`} className="w-full h-44 object-cover"/>
            <div className="p-3 text-sm text-gray-600">Treatment example</div>
          </div>
        ))}
      </div>
    </div>
  );
}
