
export default function Contact() {
  return (
    <div className="container mx-auto px-4 sm:px-6 py-12">
      <h2 className="text-2xl font-bold text-pink-600 mb-6">Contact Us</h2>
      <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow">
        <form className="grid grid-cols-1 gap-4">
          <input type="text" placeholder="Your Name" className="p-3 border rounded" />
          <input type="email" placeholder="Your Email" className="p-3 border rounded" />
          <textarea placeholder="Your Message" rows="4" className="p-3 border rounded"></textarea>
          <button type="submit" className="bg-pink-600 text-white py-3 rounded hover:bg-pink-700">Send Message</button>
        </form>
      </div>
    </div>
  );
}
