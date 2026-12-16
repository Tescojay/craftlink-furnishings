
export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#160d27] text-white flex flex-col items-center justify-center p-6">
      <h1 className="text-4xl font-bold text-yellow-400 text-center">
        CraftLink Furnishings
      </h1>

      <p className="mt-4 text-gray-300 text-center">
        Welcome to our Luxury Furniture Marketplace.
      </p>

      <a
        href="/auth"
        className="mt-8 rounded-lg bg-yellow-500 px-8 py-3 font-bold text-[#160d27]"
      >
        My Account
      </a>
    </main>
  );
}
