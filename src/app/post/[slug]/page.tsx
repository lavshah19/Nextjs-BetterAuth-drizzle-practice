import PostContent from "@/components/post/post-content";
import { auth } from "@/lib/auth";
import { getPost } from "@/lib/db/queries";
import { headers } from "next/headers";
import { notFound } from "next/navigation";


const PostDetailsPage = async ({params}:{params:Promise<{slug:string}>}) => {
  const{slug}=await params;
  const post = await getPost(slug);
  const session = await auth.api.getSession({
    headers:await headers()
  });

  const isAuthor=session?.user?.id===post?.authorId;

  if(!post) {
    notFound();
  };
  return (
   <main className="py-10">
    <div className="max-w-7xl mx-auto">
      <PostContent post={post} isAuthor={isAuthor}/>

    </div>

   </main>
  )
}

export default PostDetailsPage