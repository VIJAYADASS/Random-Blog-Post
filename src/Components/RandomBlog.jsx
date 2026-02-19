import React, { useEffect, useState } from 'react'

function RandomBlog() {
    const [blog, setBlog] = useState(null)
    const [loading, setLoading] = useState(false)

    const fetchBlog = async () => {
        try {
            setLoading(true);

            const res = await fetch("https://jsonfakery.com/blogs/random");
            const data = await res.json();   
            setBlog(data);

        } catch (err) {
            console.log("Error:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const loadBlog = async () => {
        await fetchBlog();
    };

        loadBlog();
    }, []);

    return (
        <div className='min-h-screen bg-orange-100 flex justify-center items-center p-4'>
            <div className='max-w-2xl w-full bg-slate-100 rounded-xl shadow-lg overflow-hidden'>
                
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
                        className="bg-orange-400 text-white font-semibold px-4 py-2 rounded hover:bg-orange-500"
                    >
                        Load Another Blog
                    </button>
                </div>
            </div>
      
        </div>
    ) 
}

export default RandomBlog



