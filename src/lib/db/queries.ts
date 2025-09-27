import { desc, eq } from "drizzle-orm";
import { db } from ".";
import { posts } from "./schema";






//get all posts
export async function getPosts() {
    
    try {
        const allPosts=await db.query.posts.findMany({
            orderBy:[desc(posts.createdAt)],
            with:{
                author:true
            }
        });
        return allPosts;
        
    } catch (error) {
        console.log(error);
        return [];
        
    }
}

export async function getPost(slug:string) {
    try {
        const post=await db.query.posts.findFirst({
            where: eq(posts.slug,slug),
            with:{
                author:true
            }
        });
        return post;
        
    } catch (error) {
        console.log(error);
        return null;
        
    }
}