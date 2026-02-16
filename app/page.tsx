export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center">
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-6xl p-6">
        
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col hover:shadow-2xl transition duration-300 max-w-sm mx-auto">
          
          <img
            src="https://static.vecteezy.com/system/resources/previews/001/882/528/non_2x/beautiful-landscape-pine-forest-with-mesmerizing-mountain-views-free-vector.jpg"
            alt="Landscape"
            className="h-48 w-full object-cover"
          />

          <div className="p-5 flex flex-col gap-3 flex-grow">
            <h2 className="text-xl font-bold text-gray-800">
              Mountain View
            </h2>

            <p className="text-gray-600 text-sm">
              Beautiful landscape with pine forest and mesmerizing mountain views.
            </p>

            <button className="mt-auto bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition">
              Explore
            </button>
          </div>

        </div>

      </div>
    </main>
  );
}
