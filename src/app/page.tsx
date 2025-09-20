// src/app/page.tsx

const HomePage = () => {
  return (
    <section className="relative h-[85vh] flex items-center justify-center text-center text-white">
      <img
        src="/gig.jpg"
        alt="Banner"
        className="absolute inset-0 w-full h-full object-cover opacity-80"
      />
      <div className="relative z-10">
        <h1 className="text-5xl md:text-6xl font-bold mb-4">Welcome to Our Site</h1>
        <p className="text-xl md:text-2xl">Modern. Clean. Memorable.</p>
      </div>
      <div className="absolute inset-0 bg-black opacity-30"></div>
    </section>
  );
};

export default HomePage;
