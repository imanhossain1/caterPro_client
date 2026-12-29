import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins";

const databaseUrl = process.env.MONGODB_URI;

// MongoDB credentials environment variable থেকে নেয়া হচ্ছে।
// URI source code-এ না রেখে .env.local বা deployment environment-এ রাখতে হবে।
if (!databaseUrl) {
  throw new Error("MONGODB_URI is missing");
}

const client = new MongoClient(databaseUrl);



const db = client.db("caterpro");

export const auth = betterAuth({
  // Better Auth MongoDB adapter; database/session/account tables এই db-তে থাকবে।
  database: mongodbAdapter(db, {
    client,
  }),

  // Better Auth secret environment variable থেকে নেয়া হচ্ছে।
  secret: process.env.BETTER_AUTH_SECRET,

  emailAndPassword: {
    enabled: true,
  },

  user: {
    additionalFields: {
      // Role server-side default customer।
      // input:false হওয়ার কারণে client নিজে manager/admin role পাঠাতে পারবে না।
      role: {
        type: "string",
        required: false,
        defaultValue: "customer",
        input: false,
      },
    },
  },

  // jwt() plugin Better Auth থেকে backend API-এর JWT token generate করতে দেয়।
  plugins: [jwt()],
});