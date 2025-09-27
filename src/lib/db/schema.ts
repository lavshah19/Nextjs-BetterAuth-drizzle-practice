
import { relations } from "drizzle-orm";
import { boolean, pgTable, serial, varchar, timestamp,text } from "drizzle-orm/pg-core";
export const users = pgTable("users",{
    id : varchar("id",{length: 255}).primaryKey(),
    email : varchar("email",{length: 255}).notNull().unique(),
    name : varchar("name",{length: 255}).notNull(),
    emailVerified : boolean("email_verified").notNull().default(false),
    createdAt : timestamp("created_at").notNull().defaultNow(),
    updatedAt : timestamp("updated_at").notNull().defaultNow(),
})
export const sessions = pgTable("sessions",{
    id : varchar("id",{length: 255}).primaryKey(),
    userId : varchar("user_id",{length: 255}).notNull().references(() => users.id),
   token:varchar("token",{length: 255}),
   expiresAt:timestamp("expires_at").notNull(),
   ipAddress:varchar("ip_address",{length: 255}),
   userAgent: text("user_agent"),
    createdAt : timestamp("created_at").notNull().defaultNow(),
    updatedAt : timestamp("updated_at").notNull().defaultNow(),
});

export const accounts = pgTable("accounts",{
    id : varchar("id",{length: 255}).primaryKey(),
    userId : varchar("user_id",{length: 255}).notNull().references(() => users.id),
    accountId : varchar("account_id",{length: 255}).notNull(),
    providerId : varchar("provider_id",{length: 255}).notNull(),
    password : text("password"),
    createdAt : timestamp("created_at").notNull().defaultNow(),
    updatedAt : timestamp("updated_at").notNull().defaultNow(),
});

export const posts = pgTable("posts",{
    id : serial("id").primaryKey(),
    authorId : varchar("author_id",{length: 255}).notNull().references(() => users.id),
    title : varchar("title",{length: 255}).notNull(),
    content : text("content").notNull(),
    description:varchar("description",{length: 255}).notNull(),
    slug:varchar("slug",{length: 255}).notNull().unique(),
    createdAt : timestamp("created_at").notNull().defaultNow(),
    updatedAt : timestamp("updated_at").notNull().defaultNow(),
});
export const usersRelations = relations(users, ({many})=>({
   posts:many(posts)
}))

export const postsRelations = relations(posts, ({one})=>({
    author:one(users,{
        fields:[posts.authorId],
        references:[users.id]
    })
}))

export const accountRelations = relations(accounts, ({one})=>({
    user:one(users,{
        fields:[accounts.userId],
        references:[users.id]
    })
}))

export const sessionRelations = relations(sessions, ({one})=>({
    user:one(users,{
        fields:[sessions.userId],
        references:[users.id]
    })
}))

export const schema = {
    users,
    sessions,
    accounts,
    posts
}