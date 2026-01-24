import Image from "next/image";
import Link from "next/link";
import { Header, Footer } from "@/app/components/index";
import { supabase } from "@/lib/supabaseClient";
import { redirect } from "next/navigation";

// Server-side data fetching
async function getData() {
  try {
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      redirect('/auth/login'); // Redirect to login if not authenticated
    }

    // Fetch user profile
    const { data: profile, error: profileError } = await supabase
      .from('users')
      .select('*')
      .eq('id', user.id)
      .single();

    // Fetch user's articles
    const { data: articles, error: articlesError } = await supabase
      .from('articles')
      .select('*')
      .eq('author_id', user.id)
      .order('created_at', { ascending: false })
      .limit(5);

    // Fetch user's bookmarks
    const { data: bookmarks, error: bookmarksError } = await supabase
      .from('bookmarks')
      .select('*')
      .eq('user_id', user.id);

    // Calculate stats
    const totalArticles = articles?.length || 0;
    const totalBookmarks = bookmarks?.length || 0;
    const totalViews = articles?.reduce((sum, article) => sum + (article.views || 0), 0) || 0;

    if (profileError || articlesError || bookmarksError) {
      throw new Error('Failed to fetch dashboard data');
    }

    return {
      profile: profile || {},
      articles: articles || [],
      bookmarks: bookmarks || [],
      stats: { totalArticles, totalBookmarks, totalViews }
    };
  } catch (error) {
    console.error(error);
    return { profile: {}, articles: [], bookmarks: [], stats: { totalArticles: 0, totalBookmarks: 0, totalViews: 0 } };
  }
}

export default async function DashboardOverview() {
  const { profile, articles, bookmarks, stats } = await getData();

  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 text-white py-16 px-5 lg:px-32">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl lg:text-6xl font-extrabold mb-4 bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
            Welcome back, {profile.username || profile.email || 'User'}!
          </h1>
          <p className="text-lg lg:text-xl opacity-90">
            Manage your articles, track your progress, and explore your bookmarks.
          </p>
        </div>
        <div className="absolute inset-0 bg-black/20 rounded-2xl"></div>
      </section>

      {/* Stats Section */}
      <section className="py-12 px-5 lg:px-32 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-gray-800">Your Stats</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-2xl transition-shadow duration-300">
              <div className="text-4xl font-bold text-blue-600 mb-2">{stats.totalArticles}</div>
              <p className="text-gray-600">Total Articles</p>
            </div>
            <div className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-2xl transition-shadow duration-300">
              <div className="text-4xl font-bold text-purple-600 mb-2">{stats.totalBookmarks}</div>
              <p className="text-gray-600">Bookmarked Articles</p>
            </div>
            <div className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-2xl transition-shadow duration-300">
              <div className="text-4xl font-bold text-green-600 mb-2">{stats.totalViews}</div>
              <p className="text-gray-600">Total Views</p>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Articles Section */}
      <section className="py-12 px-5 lg:px-32 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800">Your Recent Articles</h2>
            <Link href="/dashboard/article/manage" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-300">
              Create New Article
            </Link>
          </div>
          {articles.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg mb-4">You haven't published any articles yet.</p>
              <Link href="/dashboard/article/manage" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-300">
                Write Your First Article
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.map((article) => (
                <div key={article.id} className="bg-gray-50 rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300">
                  <Image
                    src={article.image_url || "/assets/images/default/defaultArticle.png"}
                    alt={article.title}
                    width={400}
                    height={200}
                    className="w-full h-40 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2 text-gray-800">{article.title}</h3>
                    <p className="text-gray-600 mb-4 line-clamp-2">
                      {article.excerpt || article.content.substring(0, 100) + "..."}
                    </p>
                    <div className="flex justify-between items-center text-sm text-gray-500 mb-4">
                      <span>{article.category}</span>
                      <span>{article.views} views</span>
                    </div>
                    <div className="flex space-x-2">
                      <Link href={`/dashboard/article/manage?id=${article.id}`} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-300 text-sm">
                        Edit
                      </Link>
                      <Link href={`/article/${article.id}`} className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors duration-300 text-sm">
                        View
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Quick Actions Section */}
      <section className="py-12 px-5 lg:px-32 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-gray-800">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link href="/dashboard/article/manage" className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-2xl transition-shadow duration-300">
              <div className="text-3xl mb-4">📝</div>
              <h3 className="text-lg font-semibold text-gray-800">Create Article</h3>
              <p className="text-gray-600 text-sm">Write and publish new content.</p>
            </Link>
            <Link href="/dashboard/articles/all" className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-2xl transition-shadow duration-300">
              <div className="text-3xl mb-4">📚</div>
              <h3 className="text-lg font-semibold text-gray-800">Manage Articles</h3>
              <p className="text-gray-600 text-sm">Edit or delete your articles.</p>
            </Link>
            <Link href="/dashboard/profile" className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-2xl transition-shadow duration-300">
              <div className="text-3xl mb-4">👤</div>
              <h3 className="text-lg font-semibold text-gray-800">Edit Profile</h3>
              <p className="text-gray-600 text-sm">Update your personal details.</p>
            </Link>
            <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
              <div className="text-3xl mb-4">❤️</div>
              <h3 className="text-lg font-semibold text-gray-800">Bookmarks ({stats.totalBookmarks})</h3>
              <p className="text-gray-600 text-sm">View your saved articles.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}