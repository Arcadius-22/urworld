import React from "react";
import Link from "next/link";
import Image from "next/image";

interface CategoryProps {
  category: {
    id: number;
    name: string;
    description?: string;
    image_url?: string;
  };
}

export default function Category({ category }: CategoryProps) {
  return (
    <Link href={`/categories/${category.name.toLowerCase().replace(/\s+/g, '-')}`} className="group block">
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
        {/* Category Image */}
        <div className="relative h-48 bg-gradient-to-br from-blue-500 to-purple-600">
          <Image
            src={category.image_url || "/assets/images/default/defaultArticle.png"} // Fallback to default image
            alt={category.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300"></div>
        </div>

        {/* Category Content */}
        <div className="p-6">
          <h3 className="text-xl font-bold mb-2 text-gray-800 group-hover:text-blue-600 transition-colors duration-200">
            {category.name}
          </h3>
          <p className="text-gray-600 text-sm line-clamp-3">
            {category.description || "Explore articles in this category and discover new insights."}
          </p>
          <div className="mt-4 text-blue-600 font-medium group-hover:text-blue-800 transition-colors duration-200">
            View Articles →
          </div>
        </div>
      </div>
    </Link>
  );
}