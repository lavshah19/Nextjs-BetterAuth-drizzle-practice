"use server";

import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { posts } from "@/lib/db/schema";
import { slugify } from "@/lib/utils";
import { and, eq, ne } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";




export async function createPost(FormData:FormData){
try {
    
    const session=await auth.api.getSession({
        headers:await headers()
    })
    if(!session || !session.user){
        return{
            success:false,
            message:"Unauthorized user please login first"
        }
    }
    //get formData
    const title=FormData.get("title") as string;
    const content=FormData.get("content") as string;
    const description=FormData.get("description") as string;

    //validate form data
    if(!title || !content || !description){
        return{
            success:false,
            message:"All fields are required"
        }
    }
    const Slug= slugify(title);
    //check if curren slug exists
    const existingSlug=await db.query.posts.findFirst({
        where:eq(posts.slug,Slug)
    })
    if(existingSlug){
        return{
            success:false,
            message:"post with same title already exists"
        }
    }
    
    
    //create post
    const [newPost]=await db.insert(posts).values({
        authorId:session.user.id,
        title,
        content,
        description,
        slug:Slug,
        
    }).returning()

    //revalidate the home page to get latest posts
    revalidatePath("/")
    revalidatePath(`/post/${Slug}`)
    revalidatePath("/profile")
    return{
        success:true,
        message:"Post created successfully",
        slug:newPost.slug
    }

    

} catch (error) {
    console.log(error);
    return{
        success:false,
        message:"Failed to create post"
    }
}


}


export async function updatePost(postId: number, formData: FormData) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session || !session.user) {
      return {
        success: false,
        message: "You must logged in to edit a post!",
      };
    }

    //get form data
    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const content = formData.get("content") as string;

   if(!title || !description || !content){
    return{
        success:false,
        message:"All fields are required"
    }
   }

    const slug = slugify(title);
    const existingPost = await db.query.posts.findFirst({
      where: and(eq(posts.slug, slug), ne(posts.id, postId)),
    });

    if (existingPost) {
      return {
        success: false,
        message: "A post with this title already exists",
      };
    }

    const post = await db.query.posts.findFirst({
      where: eq(posts.id, postId),
    });

    if (post?.authorId !== session.user.id) {
      return {
        success: false,
        message: "You can only edit your own posts!",
      };
    }

    await db
      .update(posts)
      .set({
        title,
        description,
        content,
        slug,
        updatedAt: new Date(),
      })
      .where(eq(posts.id, postId));

    revalidatePath("/");
    revalidatePath(`/post/${slug}`);
    revalidatePath("/profile");

    return {
      success: true,
      message: "Post edited succesfully",
      slug,
    };
  } catch (e) {
    console.log(e, "failed to edit");

    return {
      success: false,
      message: "Failed to update post",
    };
  } 
}

export async function deletePost(postId: number) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session || !session.user) {
      return {
        success: false,
        message: "You must logged in to delete post",
      };
    }

    const postToDelete = await db.query.posts.findFirst({
      where: eq(posts.id, postId),
    });

    if (!postToDelete) {
      return {
        success: false,
        message: "Post not found",
      };
    }
    if (postToDelete?.authorId !== session.user.id) {
      return {
        success: false,
        message: "You can only delete your own posts!",
      };
    }

    await db.delete(posts).where(eq(posts.id, postId));

    revalidatePath("/");
    revalidatePath("/profile");

    return {
      success: true,
      message: "Post deleted successfully",
    };
  } catch (e) {
    console.log(e, "failed to edit");

    return {
      success: false,
      message: "Failed to create new post",
    };
  }
}
