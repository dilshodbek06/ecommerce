interface Props {
  title: string;
  imageUrl: string;
  price: number;
  quantity: number;
  handleIncrease: () => void;
  handleDecrease: () => void;
  handleRemoveItem: () => void;
}

function CartItem({
  imageUrl,
  price,
  quantity,
  title,
  handleDecrease,
  handleIncrease,
  handleRemoveItem,
}: Props) {
  return (
    <div className="w-full max-w-3xl rounded-2xl border border-gray-200 bg-white p-3 shadow-sm">
      <div className="flex items-center justify-between gap-6">
        {/* Product */}
        <div className="flex items-center gap-8">
          <img
            src={imageUrl}
            alt={title}
            className="h-20 w-20 rounded-xl object-cover"
          />

          <div>
            <h2 className="text-xl font-bold text-gray-900">{title}</h2>
            <p className="mt-1 text-lg text-gray-500">
              {price.toLocaleString()} so'm
            </p>
          </div>
        </div>

        {/* Quantity */}
        <div className="flex items-center gap-6">
          <button
            onClick={handleDecrease}
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-gray-200 text-xl text-gray-500"
          >
            −
          </button>

          <span className="text-2xl text-gray-900">{quantity}</span>

          <button
            onClick={handleIncrease}
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-gray-200 text-xl text-gray-500"
          >
            +
          </button>
        </div>

        {/* Total price */}
        <h3 className="whitespace-nowrap text-2xl font-bold text-gray-900">
          {(quantity * price).toLocaleString()} so'm
        </h3>

        {/* Delete */}
        <button
          onClick={handleRemoveItem}
          className="text-gray-400 hover:text-red-500"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 6h18" />
            <path d="M8 6V4h8v2" />
            <path d="M19 6l-1 14H6L5 6" />
            <path d="M10 11v6M14 11v6" />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default CartItem;
