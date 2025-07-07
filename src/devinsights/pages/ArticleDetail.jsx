import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, Calendar, User, Clock, Tag, Share2 } from 'lucide-react';
import { Button } from '../../components/ui/button';

export default function ArticleDetail({ articles }) {
  const { slug } = useParams();
  const article = articles.find(article => article.slug === slug);

  if (!article) {
    return <Navigate to="/" replace />;
  }

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('es-ES', options);
  };

  const formatContent = (content) => {
    return content
      .split('\n')
      .map((line, index) => {
        if (line.startsWith('# ')) {
          return <h1 key={index} className="text-3xl font-bold text-gray-900 mt-8 mb-4">{line.substring(2)}</h1>;
        }
        if (line.startsWith('## ')) {
          return <h2 key={index} className="text-2xl font-bold text-gray-900 mt-6 mb-3">{line.substring(3)}</h2>;
        }
        if (line.startsWith('### ')) {
          return <h3 key={index} className="text-xl font-semibold text-gray-900 mt-4 mb-2">{line.substring(4)}</h3>;
        }
        if (line.startsWith('```')) {
          return null; // Skip code block markers for now
        }
        if (line.trim() === '') {
          return <br key={index} />;
        }
        if (line.includes('`')) {
          // Handle inline code
          const parts = line.split('`');
          return (
            <p key={index} className="text-gray-700 leading-relaxed mb-4">
              {parts.map((part, partIndex) => 
                partIndex % 2 === 0 ? part : <code key={partIndex} className="bg-gray-100 px-1 py-0.5 rounded text-sm font-mono">{part}</code>
              )}
            </p>
          );
        }
        return <p key={index} className="text-gray-700 leading-relaxed mb-4">{line}</p>;
      });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Back Button */}
      <div className="mb-8">
        <Link to="/devinsights">
          <Button variant="outline" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Volver al blog
          </Button>
        </Link>
      </div>

      {/* Article Header */}
      <article className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-8">
          {/* Category and Read Time */}
          <div className="flex items-center justify-between mb-4">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
              <Tag className="h-4 w-4 mr-1" />
              {article.category}
            </span>
            <span className="text-sm text-gray-500 flex items-center">
              <Clock className="h-4 w-4 mr-1" />
              {article.readTime} de lectura
            </span>
          </div>

          {/* Title */}
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
            {article.title}
          </h1>

          {/* Author and Date */}
          <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-200">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center mr-3">
                <span className="text-white font-semibold text-sm">
                  {article.author.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <div>
                <p className="font-medium text-gray-900">{article.author}</p>
                <p className="text-sm text-gray-500 flex items-center">
                  <Calendar className="h-3 w-3 mr-1" />
                  {formatDate(article.date)}
                </p>
              </div>
            </div>
            <Button variant="outline" size="sm" className="flex items-center gap-2">
              <Share2 className="h-4 w-4" />
              Compartir
            </Button>
          </div>

          {/* Summary */}
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-8">
            <p className="text-blue-800 font-medium">
              {article.summary}
            </p>
          </div>

          {/* Content */}
          <div className="prose prose-lg max-w-none">
            <div className="text-gray-700 leading-relaxed">
              {formatContent(article.content)}
            </div>
          </div>
        </div>
      </article>

      {/* Article Footer */}
      <div className="mt-8 bg-gray-50 rounded-lg p-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              ¿Te gustó este artículo?
            </h3>
            <p className="text-gray-600">
              Compártelo con otros desarrolladores que puedan encontrarlo útil
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Share2 className="h-4 w-4 mr-2" />
              Compartir
            </Button>
            <Button size="sm">
              Seguir a {article.author}
            </Button>
          </div>
        </div>
      </div>

      {/* Related Articles */}
      <div className="mt-12">
        <h3 className="text-2xl font-bold text-gray-900 mb-6">
          Artículos relacionados
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {articles
            .filter(a => a.category === article.category && a.id !== article.id)
            .slice(0, 2)
            .map((relatedArticle) => (
              <Link
                key={relatedArticle.id}
                to={`/post/${relatedArticle.slug}`}
                className="block bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {relatedArticle.category}
                  </span>
                  <span className="text-sm text-gray-500">{relatedArticle.readTime}</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                  {relatedArticle.title}
                </h4>
                <p className="text-sm text-gray-600 line-clamp-2">
                  {relatedArticle.summary}
                </p>
              </Link>
            ))}
        </div>
      </div>
    </div>
  );
} 