import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins";

const databaseUrl = process.env.MONGODB_URI;
// console.log(databaseUrl, 'conect mongodb url');


if (!databaseUrl) {
  throw new Error("MONGODB_URI is missing");
}

const client = new MongoClient(databaseUrl);



const db = client.db("caterpro");

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client,
  }),

  secret: process.env.BETTER_AUTH_SECRET,

  emailAndPassword: {
    enabled: true,
  },

  user: {
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "customer",
        input: false,
      },
    },
  },

  plugins: [jwt()],
});