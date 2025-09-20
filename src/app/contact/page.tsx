// src/app/contact/page.tsx

const ContactPage = () => {
  return (
    <div className="max-w-xl mx-auto text-center space-y-6">
      <h1 className="text-4xl font-semibold text-purple-700">Contact Us</h1>
      <p className="text-gray-700">We'd love to hear from you!</p>
      <div className="space-y-2">
        <p>📧 Email: <a href="mailto:team@example.com" className="text-blue-600 underline">team@example.com</a></p>
        <p>📍 Location: Karachi, Pakistan</p>
      </div>
    </div>
  );
};

export default ContactPage;
