"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import LoginForm from "./login-form";
import RegisterForm from "./register-form";

const AuthLayout = () => {
    const[activeTab,setActiveTab]=useState("login");
  return (
   <div className="flex justify-center items-center min-h-[80vh]">
    <div className="w-full max-w-md p-5 bg-card rounded-lg shadow-sm border">
<h1 className="text-2xl text-center font-semibold mb-4 text-gray-800 dark:text-gray-200">
    Welcome
</h1>
<Tabs defaultValue="login" className="w-full" onValueChange={setActiveTab}>
  <TabsList className="grid w-full grid-cols-2 mb-4">
    <TabsTrigger value="login">login</TabsTrigger>
    <TabsTrigger value="register">signup</TabsTrigger>
  </TabsList>
  <TabsContent value="login">
    <LoginForm/>
  </TabsContent>
  <TabsContent value="register">
    <RegisterForm onSuccess={() => setActiveTab("login")}/>
  </TabsContent>
</Tabs>
    </div>

   </div>
  )
}

export default AuthLayout