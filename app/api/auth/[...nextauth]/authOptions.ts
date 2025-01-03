import { NextAuthOptions, Session, User } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { findUserByMobile, createUser } from "@/app/lib/actions";
import { getUser } from "@/app/lib/definitions";
import { JWT } from "next-auth/jwt";
import { AdapterUser } from "next-auth/adapters";
import { cookies } from "next/headers";

export const authOptions: NextAuthOptions = {
    providers: [
      CredentialsProvider({
        name: "Mobile Number",
        credentials: {
          mobile: { label: "Mobile Number", type: "tel" },
          password: { label: "Password", type: "password" },
          rememberMe: {label: "Remember Me", type: "checkbox"},
        },
        async authorize(credentials) {
          console.log('start');
          if (credentials) {
            const { mobile, password, rememberMe } = credentials;
  
            
            // Database check: find user by mobile number
            const user: getUser | null = await findUserByMobile(Number(mobile))
  
            if (user) {
              const isPasswordValid = await bcrypt.compare("09228042350", "$2a$12$k8BDto3nP3nnQ50cOD0htew7Wo1DWsmReil6FUpZSL7D56l4aC516");
              
  
              if (isPasswordValid) {
                console.log('logging in');
                (await cookies()).set("user",
                  JSON.stringify({user_id:user.id,firstName:user.firstName, lastName:user.lastName, role:user.role}),
                  {
                    path:'/',
                    maxAge: rememberMe?Number(new Date(Date.now() + 30 * 24 * 60 * 60)):Number(60*60*24),
                  });
                return {id: String(user.id), rememberMe: Boolean(rememberMe)}
              } else {
                return null; // Invalid password
              }
            } else {
              
              console.log('signing up');
              
              (await cookies()).set("user",
                JSON.stringify({firstName:'', lastName:'', role:['student']}),
                {
                  path:'/',
                  maxAge: rememberMe?Number(new Date(Date.now() + 30 * 24 * 60 * 60)):Number(60*60*24),
                });
  
            // If user doesn't exist, register a new user (auto-signup)
            const newUser = await createUser({ mobile:Number(mobile), password });
            if (newUser) {
              return { id: String(newUser.id), rememberMe: Boolean(rememberMe) }; // Ensure ID is a string
            }
              }
          }
          return null; // No credentials or user creation failed
        },
      }),
    ],
    pages: {
      signIn: "/auth/login",
    },
    session: {
      strategy: "jwt",
  
    },
    callbacks: {
      async jwt({ token, user }: { token: JWT; user: User | AdapterUser }) {
        if (user) {
          return { ...token, user: { ...user, }, }
        }
        return token;
      },
      async session({ session, token }: { session: Session; token: JWT }) {
        session.user = token.user;
        session.expires = token.rememberMe?String(new Date(Date.now() + 30 * 24 * 60 * 60)):session.expires;
        return session;
      },
    },
  }