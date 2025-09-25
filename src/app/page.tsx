const HomePage = () => {
  return (
    <section className="text-center">
      <h2 className="text-4xl font-bold text-amber-800 mb-6">
        Welcome to Brew Haven Coffee
      </h2>
      <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
        Start your day with a cup of happiness. From espresso to cappuccino,
        we brew with love and passion.
      </p>

      <div className="flex flex-col md:flex-row justify-center gap-8">
        <img
          src="lali1"
          alt="Coffee Cup"
          className="rounded-lg shadow-lg w-72 h-48 object-cover"
        />
        <img
          src="lali2"
          alt="Latte Art"
          className="rounded-lg shadow-lg w-72 h-48 object-cover"
        />
      </div>
    </section>
  );
};

export default HomePage;
