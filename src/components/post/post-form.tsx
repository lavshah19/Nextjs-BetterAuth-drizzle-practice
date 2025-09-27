"use client";



import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { toast } from "sonner"

import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { createPost, updatePost } from "@/action/post-action";
import { useRouter } from "next/navigation";
import { PostCardProps } from "@/lib/types";
import { is } from "drizzle-orm";

const postShema=z.object({
    title:z.string().min(3,"Title must be at least 3 characters long").max(32,"Title must be at most 32 characters long"),
    content:z.string().min(3,"Content must be at least 3 characters long"),
    description:z.string().min(3,"Description must be at least 3 characters long").max(300,"Description must be at most 300 characters long"),

});

type postFormValues=z.infer<typeof postShema>; 

interface PostFormProps{
    isEditing?:boolean
    post?:{
        id:number;
        title:string;
        description:string;
        slug:string;
        createdAt:Date;
        updatedAt:Date;
        content:string;
        author:{
            name:string
        };
    }
}

const PostForm = ({isEditing,post}:PostFormProps) => {
    const router=useRouter();
    const [isPending,startTransaction]=useTransition();
    const {register,handleSubmit,formState:{errors}}=useForm<postFormValues>({
        resolver:zodResolver(postShema),
        defaultValues:isEditing && post ?{
            title:post.title,
            content:post.content,
            description:post.description

        }:{
            title:"",
            content:"",
            description:""

        },
        mode:"onChange" 

    })

    async function onFormSubmit(data:postFormValues){
        startTransaction(async ()=>{
            try {
                const formData=new FormData();
                formData.append("title",data.title);
                formData.append("content",data.content);
                formData.append("description",data.description);
                let result;
                if(isEditing && post){
                    result=await updatePost(post.id,formData);
                }
                else{
                    result=await createPost(formData);
                }
                console.log(result);
                
                if(result.success){
                    toast.success(result.message);
                    router.refresh();
                    router.push("/");
                }
                else{
                    toast.error(result.message);
                }
            } catch (error) {
                
                console.log(error);
                toast.error("failed to create post");
            }
        })

        
    }
  return <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
        <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input id="title" placeholder="Enter title" {...register("title")} 
            disabled={isPending}
            />
            {
                errors.title && <p className="text-destructive">{errors.title.message}</p>
            }


        </div>
            <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Input id="description" placeholder="Enter description" {...register("description")} 
            disabled={isPending}

            />
            {
                errors.description && <p className="text-destructive">{errors.description.message}</p>
            }

        </div>
            <div className="space-y-2">
            <Label htmlFor="content">content</Label>
            <Input id="content" placeholder="Enter content" {...register("content")}
            disabled={isPending}
            />
            {
                errors.content && <p className="text-destructive">{errors.content.message}</p>
            }

        </div>
        <Button type="submit" disabled={isPending} className="w-full">{
            isPending?"saving post...": isEditing?"Update post":"Create post"
}</Button>

    </form>
  
}

export default PostForm