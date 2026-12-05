function Checkout() {
  return (
    <div className="  flex items-center justify-center">
      <div className="w-full rounded-2xl border border-gray-200 bg-white p-5">
        <h2 className="mb-4 font-serif text-xl font-bold text-gray-900">
          Buyurtma berish
        </h2>

        <h1 className="mb-10 text-2xl font-extrabold text-gray-900">
          Jami: 1 960 000 so'm
        </h1>

        <div className="flex flex-col gap-3">
          <input
            type="text"
            placeholder="Ism"
            className="h-12 w-full rounded-xl border border-gray-300 bg-[#faf9f7] px-6 text-2xl outline-none placeholder:text-gray-400 focus:border-orange-400"
          />

          <input
            type="tel"
            placeholder="Telefon raqam"
            className="h-12 w-full rounded-xl border border-gray-300 bg-[#faf9f7] px-6 text-2xl outline-none placeholder:text-gray-400 focus:border-orange-400"
          />

          <textarea
            placeholder="Manzil"
            rows={3}
            className="w-full resize-y rounded-xl border border-gray-300 bg-[#faf9f7] px-6 py-5 text-2xl outline-none placeholder:text-gray-400 focus:border-orange-400"
          />

          <button className="h-12 w-full rounded-xl bg-[#f2942b] text-xl font-bold text-white transition hover:bg-[#e98720]">
            Buyurtma berish
          </button>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
