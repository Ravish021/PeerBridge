import SummaryUrl from '@/Common/url';
import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'

 export const PostComponent =  ()=> {
    const [allPosts, setAllPosts] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchPosts = async()=>{
        try{
            const response = await fetch(SummaryUrl.getPost.url,{
                method: SummaryUrl.getPost.method,
                headers:{
                    "Content-Type":"application/json",
                },
                credentials:"include"
            });
            const data = await response.json();
            console.log("Fetched posts:", data);  
            if(data.success){
                setAllPosts(data.data);
                setLoading(false);
            }  

        }catch(err){
        console.log("Error fetching posts:", err);
        }  
        finally{
            loading(false)
        } 
    }
    useEffect(()=>{
        fetchPosts();
    },[])

  return (
      <div className="p-3 text-white">
      {loading ? (
        <p>Loading posts...</p>
      ) : allPosts.length === 0 ? (
        <p>No posts found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {allPosts.map((post) => (
            <div
              key={post._id}
              className="w-80 h-96 p-4 border border-gray-600 rounded-lg bg-gray-800 flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-2 ">
                <img
                  src={post.image}
                  alt="img"
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div className="flex flex-col items-start justify-center ml-2 ">
                  <h2 className="font-semibold text-lg">{post.userName}</h2>
                  <p className="text-xs text-gray-400">{post.CollegeName}</p>
                </div>
              </div>

              {/* Content (scroll if too long) */}
              <div className="flex-1 text-base overflow-y-auto no-scrollbar  text-gray-200 border border-gray-500 rounded-md p-2">
                {post.content}
              </div>

              {/* Footer */}
              <p className="text-xs text-gray-500 mt-2">
                {new Date(post.createdAt).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

