
export default function Home() {
  return (
    <section className="bg-gradient-to-r from-white to-pink-50">
      <div className="container mx-auto px-4 sm:px-6 py-12 sm:py-16 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight">Expert Dermatology & Aesthetic Care — Now Available Online</h2>
          <p className="mt-4 text-gray-600 text-sm sm:text-base">Dr. Samatha M Swamy (MBBS, MD Dermatology) provides evidence-based dermatology, advanced laser treatments and personalised skin wellness plans in Bengaluru.</p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <a href="/contact" className="inline-block bg-pink-600 text-white px-6 py-3 rounded-md shadow">Book Consultation</a>
            <a href="/services" className="inline-block border border-pink-600 text-pink-600 px-6 py-3 rounded-md">View Services</a>
          </div>
        </div>
        <div className="flex justify-center">
          <img src="https://source.unsplash.com/1000x600/?dermatology,clinic" alt="clinic" className="rounded-lg shadow-lg w-full max-w-md object-cover"/>
        </div>
      </div>
    </section>
  );
}
