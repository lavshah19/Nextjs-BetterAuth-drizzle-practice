import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { toast } from "sonner"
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
import { signUp } from "@/lib/auth-client";
const registerSchema=z.object({
    name:z.string().min(3,"Name must be at least 3 characters long").max(32,"Name must be at most 32 characters long"),
    email:z.string().email("Please enter valid email"),
    password:z
    .string()
    .min(6, "Password must be at least 6 characters long")
    .max(32, "Password must be at most 32 characters long"),
    confirmPassword:z.string().min(6, "Password must be at least 6 characters long")
    .max(32, "Password must be at most 32 characters long"),
}).refine(data=>data.password===data.confirmPassword,{message:"passwords do not match",path:["confirmPassword"]});

type registerFormValues=z.infer<typeof registerSchema>;

interface RegisterFormProps{
    onSuccess:()=>void
}

const RegisterForm = ({onSuccess}:RegisterFormProps) => {
     const [isLoading, setIsLoading] = useState(false);
      //initialized form
      const form = useForm<registerFormValues>({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            name:"",
          email: "",
          password: "",
          confirmPassword:""
        },
        mode: "onChange",
      });
      const onRegisterSubmit = async (data: registerFormValues)=>{
        setIsLoading(true);
        try{
          const {error}=await signUp.email({
            name:data.name,
            email:data.email,
            password:data.password
          });
          if(error){
            toast.error("failed to create account");
     
            return;
          }
          toast.success("account created successfully,please login to continue");
         if(onSuccess){
            onSuccess();
         }
   
            
        }catch(error){
            console.log(error);
            
        }finally{
            setIsLoading(false);
        }
      }
      
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onRegisterSubmit)} className="space-y-4">
               <FormField
        control={form.control}
        name="name"
        render={({field})=>(
          <FormItem>
            <FormLabel>Name</FormLabel>
            <FormControl>
              <Input {...field}  placeholder="Enter your name" />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}/>
        <FormField
        control={form.control}
        name="email"
        render={({field})=>(
          <FormItem>
            <FormLabel>Email</FormLabel>
            <FormControl>
              <Input {...field} type="email" placeholder="Enter your email" />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}/>
                <FormField
        control={form.control}
        name="password"
        render={({field})=>(
          <FormItem>
            <FormLabel>Password</FormLabel>
            <FormControl>
              <Input {...field} type="password" placeholder="Enter your password" />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}/>
                <FormField
        control={form.control}
        name="confirmPassword"
        render={({field})=>(
          <FormItem>
            <FormLabel>Confirm Password</FormLabel>
            <FormControl>
              <Input {...field} type="password" placeholder="Enter your password" />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}/>
        <Button type="submit" disabled={isLoading || !form.formState.isValid} className="w-full" >
            {
                isLoading ? "Creating account..." : "create account"
            }
            
            </Button>

      
      </form>
    </Form>
  )
}

export default RegisterForm