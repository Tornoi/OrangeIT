import { Link } from "react-router-dom";

interface ProductCardProps {
  id: number;
  brand: string;
  title: string;
  description: string;
  price: number;
  image: string;
  isNew?: boolean;
}

export default function ProductCard({
  id,
  brand,
  title,
  description,
  price,
  image,
  isNew = false,
}: ProductCardProps) {
  return (
    <Link to={`/product/${id}`} className="block h-full">
      <div className="bg-white rounded-2xl shadow-sm h-full flex flex-col overflow-hidden hover:shadow-md transition">
        {/* Image */}
        <div className="relative bg-gray-50 h-72 flex items-center justify-center p-6">
          <span className="absolute top-3 left-4 text-xs text-gray-500 font-semibold">
            {brand}
          </span>

          {isNew && (
            <div className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-md">
              NEW
            </div>
          )}

          <img
            src={image}
            alt={title}
            className="max-h-full object-contain transition-transform duration-300 hover:scale-105"
          />
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col flex-1 border-t border-gray-100">
          <h3 className="font-semibold text-gray-900 text-sm line-clamp-2 min-h-[40px]">
            {title}
          </h3>

          <p className="text-xs text-gray-500 line-clamp-2 min-h-[32px] mt-1">
            {description}
          </p>

          <p className="text-red-500 font-bold text-lg mt-auto">
            ฿{price.toLocaleString()}
          </p>
        </div>
      </div>
    </Link>
  );
}
