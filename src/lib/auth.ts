
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "./db";
import * as schema from "./db/schema"

export const auth = betterAuth({
appName:"Nextjs Blog",
secret:process.env.BETTER_AUTH_SECRET,  
baseURL:process.env.BASE_URL,
database:drizzleAdapter(db,{
   provider:"pg",
   schema:{
      ...schema,
      user: schema.users,
      session: schema.sessions,
      account: schema.accounts

   },

}),
 emailAndPassword:{
    enabled: true,
    requireEmailVerification: false,
    minPasswordLength: 6,
    maxPasswordLength: 30,
    autoSignIn:false,
 },
 session:{
    expiresIn: 60 * 60 * 24 * 30, // 30 days
    updateAge: 60 * 60 * 24 * 14, // 14 days
    	cookieCache: {
			enabled: true, // Enable caching session in cookie (default: `false`)	
			maxAge: 60 * 5 // 5 minutes
		},
        disableSessionRefresh: false,
    
 },
 advanced:{
    useSecureCookies: process.env.NODE_ENV === "production",
    defaultCookieAttributes: {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production"
    }
 }
 	
})