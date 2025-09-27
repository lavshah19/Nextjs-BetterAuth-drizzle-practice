
import Container from "@/components/layout/container";
import PostForm from "@/components/post/post-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { auth } from "@/lib/auth";
import { getPost } from "@/lib/db/queries";
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";


const EditPostPage = async ({params}:{params:Promise<{slug:string}>}) => {
  const{slug}=await params;
  const sessions= await auth.api.getSession({
    headers:await headers()
  });
  if(!sessions || !sessions.user) redirect("/auth");

  const post =await getPost(slug);

  if(!post) notFound();
  if(post.authorId!==sessions.user.id) redirect("/");
  
  return <Container>
    <div className="max-w-4xl mx-auto mb-6 mt-4 ">
      <Card className="p-6">
      <CardHeader>
      <CardTitle className="text-3xl font-bold">Edit Post</CardTitle>
      </CardHeader>
      <CardContent>
         <PostForm post={post} isEditing={true}/>
      </CardContent>
      </Card>
      


    </div>
  </Container>
}

export default EditPostPage