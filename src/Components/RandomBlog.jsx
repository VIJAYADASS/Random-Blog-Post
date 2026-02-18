import React, { useEffect, useState } from 'react'

function RandomBlog() {
    const [blog, setBlog] = useState("")
    const [loading, setLoading] = useState("")

    const fetchBlog = async () => {
        setLoading(true);

        try {
            const res = await fetch("https://jsonfakery.com/blogs/random");
            const data = res.json;
            setBlog(data)
        } catch (err) {
            console.log(err, "Error fetching blog")
        }

        setLoading(false);
    };

    useEffect(() => {
        const loadBlog = async () => {
        await fetchBlog();
    };

        loadBlog();
    }, []);

    return (
        <div className='min-h-screen bg-orange-50 flex justify-center items-center p-4'>
            <div className='max-w-2xl w-full rounded-xl shadow-lg overflow-hidden'>
                
                <div className='m-2 p-3'>
                    <h1 className="text-3xl font-serif font-bold text-orange-900 ">The Random Post</h1>
                     <p className="text-orange-700/70 italic text-sm">Discover something new every click.</p>
                 </div>
              
              {blog && (
                  <img
                    src={`https://picsum.photos/seed/${blog.id}/800/400`}
                      alt='blog'
                      className='w-full h-56 object-cover'
                  />
                )}
                

                <div className='p-6 m-2'>
                    <h2 className='text-2xl font-bold mb-2'>
                      Random Blog Post
                    </h2>

                    {loading ? (
                      <p>Loading...</p>
                        ) : (
                        <>
                            <p className="text-sm text-gray-500 mb-2">
                                By {blog?.author}
                            </p>

                            <h2 className="text-xl font-semibold mb-3">
                                { blog?.title}
                            </h2>

                            <p className="text-gray-600 mb-4">
                                {blog?.content || blog?.description}
                            </p>   
                        </>
                    
                    )}

                    <button
                        onClick={fetchBlog}
                        className="bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700"
                    >
                        Load Another Blog
                    </button>
                </div>
            </div>
      
        </div>
    ) 
}

export default RandomBlog



// import React, { useState, useEffect } from 'react';

// const RandomBlog = () => {
//   const [blog, setBlog] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [isRefreshing, setIsRefreshing] = useState(false);

//   const fetchRandomBlog = async () => {
//     setIsRefreshing(true);
//     try {
//       // Fetching the random blog endpoint
//       const response = await fetch('https://jsonfakery.com/blogs/random');
//       const data = await response.json();
//       setBlog(data);
//     } catch (error) {
//       console.error("Error fetching blog:", error);
//     } finally {
//       setLoading(false);
//       setIsRefreshing(false);
//     }
//   };

//   useEffect(() => {
//     fetchRandomBlog();
//   }, []);

//   return (
//     <div className="min-h-screen bg-orange-50 flex flex-col items-center justify-center p-4">
//       {/* Header */}
//       <div className="max-w-2xl w-full mb-8 flex justify-between items-center">
//         <div>
//           <h1 className="text-3xl font-serif font-bold text-orange-900">The Random Post</h1>
//           <p className="text-orange-700/70 italic text-sm">Discover something new every click.</p>
//         </div>
//         <button 
//           onClick={fetchRandomBlog}
//           disabled={isRefreshing}
//           className={`p-3 rounded-full bg-white shadow-sm border border-orange-200 text-orange-600 hover:bg-orange-600 hover:text-white transition-all duration-300 ${isRefreshing ? 'animate-spin' : ''}`}
//         >
//           <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
//           </svg>
//         </button>
//       </div>

//       {/* Blog Card */}
//       <main className="max-w-2xl w-full">
//         {loading ? (
//           <div className="bg-white rounded-3xl p-10 shadow-xl border border-orange-100 animate-pulse">
//             <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
//             <div className="h-10 bg-gray-200 rounded w-3/4 mb-6"></div>
//             <div className="space-y-3">
//               <div className="h-4 bg-gray-200 rounded"></div>
//               <div className="h-4 bg-gray-200 rounded"></div>
//               <div className="h-4 bg-gray-200 rounded w-5/6"></div>
//             </div>
//           </div>
//         ) : (
//           <article className={`bg-white rounded-3xl overflow-hidden shadow-xl border border-orange-100 transition-all duration-500 transform ${isRefreshing ? 'opacity-50 scale-95' : 'opacity-100 scale-100'}`}>
//             {/* Cover Image */}
//             <div className="h-64 bg-orange-200 relative">
//               <img 
//                 src={`https://picsum.photos/seed/${blog?.id}/800/600`} 
//                 alt="Blog cover" 
//                 className="w-full h-full object-cover"
//               />
//               <div className="absolute top-4 left-4">
//                 <span className="bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-orange-600 uppercase tracking-widest">
//                   {blog?.category || 'Lifestyle'}
//                 </span>
//               </div>
//             </div>

//             <div className="p-8 md:p-12">
//               <div className="flex items-center gap-3 mb-6">
//                 <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold">
//                   {blog?.author?.charAt(0) || 'A'}
//                 </div>
//                 <div>
//                   <p className="text-sm font-bold text-gray-900">{blog?.author || 'Anonymous Author'}</p>
//                   <p className="text-xs text-gray-500">{new Date().toLocaleDateString()} • 5 min read</p>
//                 </div>
//               </div>

//               <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-6 leading-tight">
//                 {blog?.title}
//               </h2>

//               <div className="prose prose-orange max-w-none text-gray-600 leading-relaxed mb-8">
//                 {/* Note: JSON Fakery blog content is usually a long string. 
//                   If it contains HTML, use dangerouslySetInnerHTML. 
//                 */}
//                 <p>{blog?.content || blog?.description}</p>
//               </div>

//               <div className="flex items-center justify-between pt-8 border-t border-orange-50">
//                 <div className="flex gap-4">
//                   <button className="flex items-center gap-1 text-gray-400 hover:text-orange-500 transition-colors">
//                     <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
//                     <span className="text-sm">24</span>
//                   </button>
//                   <button className="flex items-center gap-1 text-gray-400 hover:text-orange-500 transition-colors">
//                     <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>
//                     <span className="text-sm">12</span>
//                   </button>
//                 </div>
//                 <button className="text-orange-600 font-bold text-sm hover:underline">
//                   Share Post
//                 </button>
//               </div>
//             </div>
//           </article>
//         )}
//       </main>
//     </div>
//   );
// };

// export default RandomBlog;

// Change the code what beginner thought even its simple but good UI need