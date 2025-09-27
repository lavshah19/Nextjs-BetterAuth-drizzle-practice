

import PostList from "@/components/post/post-list";
import { Button } from "@/components/ui/button";
import { getPosts } from "@/lib/db/queries";

export const metadata ={
  title:"Home",
  description:"Welcome to my blog" 
}

export default async function Home() {
  const posts= await getPosts();
  // console.log(posts);
  return (
 <main className="py-10"> 
  <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
<h1 className="text-3xl font-bold">Welcome to my blog</h1>
{
  posts.length===0?<div className="text-3xl font-bold">No posts found</div>:<PostList posts={posts}/>
}
  </div>
 </main>
  );
}
