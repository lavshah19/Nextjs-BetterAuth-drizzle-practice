"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { signIn } from "@/lib/auth-client";
import { toast } from "sonner"
import { useRouter } from "next/navigation";
const loginSchema = z.object({
  email: z.string().email("Please enter valid email"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters long")
    .max(32, "Password must be at most 32 characters long"),
});
type LoginFormValues = z.infer<typeof loginSchema>;
const LoginForm = () => {
  const [isLoading, setIsLoading] = useState(false);
  const router=useRouter();
  //initialized form
  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
    mode: "onChange", 
  });
  const onLoginSubmit = async (data: LoginFormValues)=>{
    setIsLoading(true);
    try {
        const{error}=await signIn.email(
          {email:data.email,    
        password:data.password,
        rememberMe:false}
        );
        if(error){
          toast.error(error.message);
          return;
         
        }
        toast.success("logged in successfully");
        router.push("/");
     
        
    } catch (error) {
        console.log(error);
        
    }finally{
        setIsLoading(false);
    }

  }
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onLoginSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input {...field} type="email" placeholder="Enter your email" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  type="password"
                  placeholder="Enter your password"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full" disabled={isLoading || !form.formState.isValid}>
          {isLoading ? "logining..." : "login"}
        </Button>
      </form>
    </Form>
  );
};

export default LoginForm;
