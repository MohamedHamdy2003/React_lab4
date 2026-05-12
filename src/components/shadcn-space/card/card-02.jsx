import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ArrowRight, Heart, Star, Truck } from "lucide-react";

const PreviewCard = ({ product }) => (
  <Card className="relative gap-0 py-0 rounded-2xl group overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
    {/* Image Container */}
    <div className="overflow-hidden rounded-t-2xl relative bg-gray-100">
      <a href="#" className="block">
        <div className="w-full h-72 relative">
          <img
            src={product.image}
            alt={product.name}
            width={440}
            height={300}
            className="w-full h-full object-cover rounded-t-2xl group-hover:scale-110 transition-transform duration-500"
          />
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>
      </a>

      {/* Action Buttons */}
      <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
        <button className="p-3 bg-white/90 backdrop-blur rounded-full hover:bg-white transition shadow-lg">
          <Heart size={20} className="text-red-500" />
        </button>
        <button className="p-3 bg-white/90 backdrop-blur rounded-full hover:bg-white transition shadow-lg">
          <ArrowRight size={20} className="text-blue-600" />
        </button>
      </div>

      {/* Stock Status Badge */}
      <div className="absolute top-4 left-4">
        <Badge className={`px-3 py-1 font-semibold text-xs ${
          product.status === "In Stock" 
            ? "bg-green-500/20 text-green-700" 
            : product.status === "Low Stock" 
            ? "bg-yellow-500/20 text-yellow-700" 
            : "bg-red-500/20 text-red-700"
        }`}>
          {product.status}
        </Badge>
      </div>
    </div>

    {/* Content */}
    <div className="p-6 bg-white relative">
      <div className="mb-4">
        <a href="#">
          <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition line-clamp-2 mb-1">
            {product.name}
          </h3>
        </a>
        <p className="text-sm text-gray-500 line-clamp-2">
          {product.description}
        </p>
      </div>

      {/* Rating */}
      <div className="flex items-center gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />
        ))}
        <span className="text-xs text-gray-500 ml-2">(128 reviews)</span>
      </div>

      {/* Category and Price */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-gray-600 uppercase tracking-wider px-3 py-1 bg-gray-100 rounded-full">
            {product.category}
          </span>
        </div>
        <span className="text-2xl font-bold text-blue-600">
          ${product.price}
        </span>
      </div>

      {/* Free Shipping Badge */}
      <div className="flex items-center gap-2 text-xs text-green-600 font-semibold mb-4">
        <Truck size={16} />
        Free Shipping
      </div>

      {/* Add to Cart Button */}
      <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 rounded-lg hover:shadow-lg transition transform group-hover:scale-105 active:scale-95">
        Add to Cart
      </button>
    </div>
  </Card>
);

export default PreviewCard;
