import NextAuth from "next-auth"
import GoogleProvider from "next-auth/providers/google";

const config = {
  providers: [
    GoogleProvider({
        clientId: process.env.NEXT_GOOGLE_CLIENT_ID as string,
        clientSecret: process.env.NEXT_GOOGLE_CLIENT_SECRET as string,
    })
  ]
}

const handler = NextAuth(config)

export{handler as GET, handler as POST};