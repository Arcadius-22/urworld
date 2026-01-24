import Image from "next/image";
import Link from "next/link";
import { Header, Footer } from "@/app/components/index";
import { supabase } from "@/lib/supabaseClient";
import { notFound } from "next/navigation";

// Generate metadata for SEO
export async function generateMetadata({ params }: { params: { slug: string } }) {
  const categoryName = params.slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  return {
    title: `${categoryName} - UrWorld`,
    description: `Explore articles in the ${categoryName} category on UrWorld.`,
  };
}

// Server-side data fetching
async function getData(slug: string) {
  try {
    // Convert slug back to category name (e.g., "tech-news" -> "Tech News")
    const categoryName = slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

    // Fetch category details
    const { data: category, error: categoryError } = await supabase
      .from('categories')
      .select('*')
      .eq('name', categoryName)
      .single();

    if (categoryError || !category) {
      return { category: null, articles: [] };
    }

    // Fetch articles in this category
    const { data: articles, error: articlesError } = await supabase
      .from('articles')
      .select('*')
      .eq('category', categoryName)
      .eq('published', true)
      .order('created_at', { ascending: false });

    if (articlesError) {
      throw new Error('Failed to fetch articles');
    }

    return { category, articles: articles || [] };
  } catch (error) {
    console.error(error);
    return { category: null, articles: [] };
  }
}

export default async function CategoryPage({ params }: { params: { slug: string } }) {
  const { category, articles } = await getData(params.slug);

  if (!category) {
    notFound(); // Show 404 if category not found
  }

  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="relative bg-linear-to-r from-blue-600 via-purple-600 to-indigo-700 text-white py-20 px-5 lg:px-32">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl lg:text-7xl font-extrabold mb-6 bg-linear-to-r from-white to-gray-200 bg-clip-text text-transparent">
            {category.name}
          </h1>
          <p className="text-xl lg:text-2xl mb-8 opacity-90">
            {category.description || "Dive into the latest articles and insights in this category."}
          </p>
          <div className="flex justify-center space-x-4">
            <Link href="/" className="bg-white text-blue-600 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300">
              Back to Home
            </Link>
            <Link href="/categories" className="border-2 border-white text-white px-6 py-3 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-colors duration-300">
              All Categories
            </Link>
          </div>
        </div>
        <div className="absolute inset-0 bg-black/20 rounded-2xl"></div>
      </section>

      {/* Articles Section */}
      <section className="py-16 px-5 lg:px-32 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-gray-800">Articles in {category.name}</h2>
          {articles.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg mb-4">No articles available in this category yet.</p>
              <Link href="/" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-300">
                Explore Other Categories
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.map((article) => (
                <Link key={article.id} href={`/article/${article.id}`} className="group">
                  <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300">
                    <Image
                      src={article.image_url || "/assets/images/default/defaultArticle.png"}
                      alt={article.title}
                      width={400}
                      height={250}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="p-6">
                      <h3 className="text-xl font-semibold mb-2 text-gray-800 group-hover:text-blue-600 transition-colors duration-200">
                        {article.title}
                      </h3>
                      <p className="text-gray-600 mb-4 line-clamp-3">
                        {article.excerpt || article.content.substring(0, 150) + "..."}
                      </p>
                      <div className="flex justify-between items-center text-sm text-gray-500">
                        <span>{new Date(article.created_at).toLocaleDateString()}</span>
                        <span>{article.views} views</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}