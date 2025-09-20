// src/app/about/page.tsx

const AboutPage = () => {
  return (
    <div className="space-y-12">
      <section className="text-center">
        <h1 className="text-4xl font-semibold text-blue-700 mb-2">About Us</h1>
        <p className="text-gray-600">Our mission is to build clean and scalable web apps.</p>
      </section>

      <section className="bg-gray-50 p-6 rounded-md shadow-sm">
        <h2 className="text-2xl font-semibold mb-2">Why Next.js?</h2>
        <p className="text-gray-700">
          Next.js 15 provides cutting-edge features like App Router, TypeScript support, and fast loading.
        </p>
      </section>
    </div>
  );
};

export default AboutPage;
