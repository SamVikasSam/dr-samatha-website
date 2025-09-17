
export default function Services() {
  const services = [
    {title: 'Acne & Scar Treatment', desc: 'Medical therapy, peels, microneedling & PRP.'},
    {title: 'Laser Treatments', desc: 'Laser hair reduction, pigmentation, vascular.'},
    {title: 'Anti-Aging Therapies', desc: 'Botox, fillers, skin boosters.'},
    {title: 'Hair Restoration', desc: 'PRP & medical management.'},
    {title: 'Dermatosurgery', desc: 'Minor procedures & biopsies.'}
  ];
  return (
    <div className="container mx-auto px-4 sm:px-6 py-12">
      <h2 className="text-2xl font-bold text-pink-600 mb-6">Our Services</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {services.map((s, idx) => (
          <div key={idx} className="p-6 border rounded-lg shadow hover:shadow-lg">
            <h3 className="font-semibold text-lg">{s.title}</h3>
            <p className="text-sm text-gray-600 mt-2">{s.desc}</p>
            <a href="/contact" className="text-pink-600 mt-3 inline-block">Book this</a>
          </div>
        ))}
      </div>
    </div>
  );
}
