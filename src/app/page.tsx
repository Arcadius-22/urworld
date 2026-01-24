import Image from "next/image";
import Link from "next/link";
import { Header, Footer, Category } from "@/app/components/index";
import { supabase } from "@/lib/supabaseClient";

// Server-side data fetching (for Next.js 13+ app router, this can be done in the component or via a loader)
async function getData() {
  try {
    // Fetch latest 6 articles (published only)
    const { data: articles, error: articlesError } = await supabase
      .from('articles')
      .select('*')
      .eq('published', true)
      .order('created_at', { ascending: false })
      .limit(6);

    // Fetch categories
    const { data: categories, error: categoriesError } = await supabase
      .from('categories')
      .select('*')
      .order('name');

    if (articlesError || categoriesError) {
      throw new Error('Failed to fetch data');
    }

    return { articles: articles || [], categories: categories || [] };
  } catch (error) {
    console.error(error);
    return { articles: [], categories: [] };
  }
}

export default async function Home() {
  const { articles, categories } = await getData();

  return (
    <>
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 text-white py-20 px-5 lg:px-32">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl lg:text-7xl font-extrabold mb-6 bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
            Welcome to UrWorld
          </h1>
          <p className="text-xl lg:text-2xl mb-8 opacity-90">
            Discover insightful articles, explore diverse categories, and dive into the world of knowledge.
          </p>
          <Link href="/categories" className="inline-block bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300 shadow-lg">
            Explore Now
          </Link>
        </div>
        <div className="absolute inset-0 bg-black/20 rounded-2xl"></div>
      </section>

      {/* Latest Articles Section */}
      <section className="py-16 px-5 lg:px-32 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Latest Articles</h2>
          {articles.length === 0 ? (
            <p className="text-center text-gray-500">No articles available yet. Check back soon!</p>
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
                        <span>{article.category}</span>
                        <span>{article.views} views</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
          <div className="text-center mt-12">
            <Link href="/categories" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-300">
              View All Articles
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 px-5 lg:px-32 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Explore Categories</h2>
          {categories.length === 0 ? (
            <p className="text-center text-gray-500">No categories available yet.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {categories.map((category) => (
                <Category key={category.id} category={category} />
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}