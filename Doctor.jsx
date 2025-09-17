
import doctorPhoto from '../assets/samm.JPG';

export default function Doctor() {
  return (
    <div className="container mx-auto px-4 sm:px-6 py-12">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <img src={doctorPhoto} alt="Dr Samatha" className="w-40 h-40 object-cover rounded-full shadow"/>
          <div>
            <h2 className="text-2xl font-bold text-pink-600">Dr. Samatha M Swamy</h2>
            <p className="text-sm text-gray-600">MD, MBBS — Dermatologist</p>
            <p className="mt-3 text-gray-700">Panathur Main Road, Varthur, Bengaluru - 560087<br/>Phone: +91 94910 27004 / +91 85559 18484<br/>Available for online consultation</p>
            <div className="mt-3"><a href="https://www.practo.com/bangalore/doctor/dr-samatha-m-swamy-dermatologist-1" className="text-pink-600 mr-3">Practo</a><a href="https://www.apollo247.com/doctors/dr-samatha-m-swamy-3bb99547-d3b7-4f6f-8c17-f2bdb8cb0f4e" className="text-pink-600">Apollo247</a></div>
          </div>
        </div>
        <div className="mt-6 text-sm text-gray-600">
          <h3 className="font-semibold">About</h3>
          <p>Dr. Samatha M Swamy is an experienced dermatologist specializing in medical and aesthetic dermatology. She focuses on personalised, evidence-based care.</p>
        </div>
      </div>
    </div>
  );
}
