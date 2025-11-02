import { useEffect, useState } from "react";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [selectedProducts, setSelectedProducts] = useState([]); // ✅ آیتم‌های انتخاب‌شده
  const [showModal, setShowModal] = useState(false); // ✅ نمایش مودال ۵ آیتم انتخابی
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 📦 گرفتن داده‌ها از API
  useEffect(() => {
    setLoading(true);
    fetch("https://dummyjson.com/products")
      .then((res) => {
        if (!res.ok) throw new Error("خطا در دریافت اطلاعات از سرور");
        return res.json();
      })
      .then((data) => setProducts(data.products))
      .catch((err) => {
        console.error("❌ خطا:", err);
        setError("مشکلی در دریافت داده‌ها پیش آمده است 😞");
      })
      .finally(() => setLoading(false));
  }, []);

  // ✅ تابع انتخاب/حذف محصول
  const toggleSelect = (product) => {
    if (selectedProducts.includes(product)) {
      // اگر از قبل انتخاب شده بود → حذفش کن
      setSelectedProducts(selectedProducts.filter((p) => p !== product));
    } else {
      // اضافه کن فقط اگه کمتر از ۵ تا هست
      if (selectedProducts.length < 5) {
        setSelectedProducts([...selectedProducts, product]);
      } else {
        alert("فقط می‌تونی ۵ محصول انتخاب کنی ✋");
      }
    }
  };

  // 🌀 نمایش لودینگ
  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-pink-100 via-white to-blue-100">
        <div className="relative w-16 h-16 mb-5">
          <div className="absolute inset-0 border-4 border-pink-400 border-t-transparent rounded-full animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center text-4xl animate-bounce">
            🛍️
          </div>
        </div>
        <p className="text-gray-700 text-lg font-semibold animate-pulse">
          در حال بارگذاری محصولات...
        </p>
      </div>
    );
  }

  // 💥 نمایش خطا
  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-red-50">
        <p className="text-red-600 font-bold text-lg mb-4">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
        >
          تلاش مجدد 🔄
        </button>
      </div>
    );
  }

  // 💎 نمایش محصولات
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-white to-blue-100 p-10 relative">
      <h1 className="text-4xl font-extrabold mb-12 text-center text-gray-800 drop-shadow-sm">
        فروشگاه مدرن من
      </h1>

      {/* 🔲 کارت‌ها */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {products.map((product) => (
          <div
            key={product.id}
            className={`bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden group relative ${
              selectedProducts.includes(product)
                ? "ring-4 ring-pink-400"
                : ""
            }`}
          >
            {/* ✅ چک‌باکس انتخاب */}
            <div className="absolute top-3 right-3 z-10 bg-white rounded-full shadow-md p-1">
              <input
                type="checkbox"
                checked={selectedProducts.includes(product)}
                onChange={() => toggleSelect(product)}
                className="w-5 h-5 accent-pink-500 cursor-pointer"
              />
            </div>

            <img
              src={product.thumbnail}
              alt={product.title}
              className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="p-4">
              <h2 className="text-lg font-semibold text-gray-800 mb-1 truncate">
                {product.title}
              </h2>
              <p className="text-gray-500 text-sm line-clamp-2 mb-3">
                {product.description}
              </p>
              <div className="flex items-center justify-between">
                <p className="text-pink-600 font-bold text-lg">
                  ${product.price}
                </p>
                <button className="bg-pink-500 hover:bg-pink-600 text-white text-xs px-3 py-1.5 rounded-full transition">
                  افزودن 🛒
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 🟣 دکمه نمایش انتخاب‌ها */}
      {selectedProducts.length === 5 && (
        <div className="fixed bottom-6 left-0 w-full flex justify-center z-40">
          <button
            onClick={() => setShowModal(true)}
            className="bg-pink-600 hover:bg-pink-700 text-white px-6 py-3 rounded-full shadow-lg transition text-lg font-semibold"
          >
            نمایش ۵ محصول انتخاب‌شده 💎
          </button>
        </div>
      )}

      {/* 💬 مودال نمایش عناوین ۵ محصول انتخابی */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-2xl shadow-xl p-6 w-[90%] max-w-md relative">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-2 right-3 text-gray-400 hover:text-black text-2xl"
            >
              ×
            </button>

            <h2 className="text-2xl font-bold mb-4 text-gray-800 text-center">
              محصولات انتخاب‌شده ✨
            </h2>

            <ul className="space-y-3 text-gray-700">
              {selectedProducts.map((p) => (
                <li key={p.id} className="border-b border-gray-200 pb-2">
                  {p.title}
                </li>
              ))}
            </ul>

            <button
              onClick={() => setShowModal(false)}
              className="mt-6 w-full bg-pink-500 hover:bg-pink-600 text-white py-2 rounded-xl transition"
            >
              بستن
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
