import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { blogPosts } from '../data/blogPosts';
import { Calendar, Clock, ChevronRight } from 'lucide-react';

export default function Blog() {
  return (
    <div className="pt-32 pb-24 bg-urfa-light min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-[1px] w-12 bg-urfa-red"></div>
            <span className="text-urfa-red font-serif italic tracking-widest uppercase text-sm">Kültür & Yaşam</span>
            <div className="h-[1px] w-12 bg-urfa-red"></div>
          </div>
          <h1 className="text-4xl md:text-6xl font-serif text-urfa-dark mb-6">Blog</h1>
          <p className="text-lg text-urfa-dark/70 max-w-2xl mx-auto font-light">
            Şanlıurfa'nın köklü tarihi, eşsiz lezzetleri ve sıra gecesi kültürü hakkında merak ettiğiniz her şey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.div 
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-md border border-urfa-border group hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <Link to={`/blog/${post.id}`} className="relative h-60 overflow-hidden block">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-urfa-dark/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Link>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center gap-4 text-xs text-urfa-dark/50 mb-4 font-medium uppercase tracking-wider">
                  <div className="flex items-center gap-1">
                    <Calendar size={14} />
                    <span>{post.displayDate}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={14} />
                    <span>{post.readTime}</span>
                  </div>
                </div>
                <Link to={`/blog/${post.id}`}>
                  <h2 className="text-2xl font-serif font-bold text-urfa-dark mb-3 group-hover:text-urfa-red transition-colors line-clamp-2">
                    {post.title}
                  </h2>
                </Link>
                <p className="text-urfa-dark/70 font-light mb-6 line-clamp-3 flex-grow">
                  {post.excerpt}
                </p>
                <Link 
                  to={`/blog/${post.id}`}
                  className="inline-flex items-center gap-2 text-urfa-red font-semibold hover:text-urfa-dark transition-colors mt-auto"
                >
                  Devamını Oku <ChevronRight size={18} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
