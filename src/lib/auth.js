import CredentialsProvider from 'next-auth/providers/credentials';
import GithubProvider from 'next-auth/providers/github';
import GoogleProvider from 'next-auth/providers/google';
import dbConnect from './db';
import User from '@/models/User';
import bcrypt from 'bcryptjs';

const providers = [
  CredentialsProvider({
    name: 'Credentials',
    credentials: {
      email: { label: "Email", type: "email" },
      password: { label: "Password", type: "password" }
    },
    async authorize(credentials) {
      await dbConnect();
      
      if (!credentials?.email || !credentials?.password) {
        throw new Error('Please enter email and password');
      }

      const user = await User.findOne({ email: credentials.email.toLowerCase() });
      if (!user) {
        throw new Error('No user found with this email');
      }

      const isPasswordCorrect = await bcrypt.compare(credentials.password, user.password);
      if (!isPasswordCorrect) {
        throw new Error('Incorrect password');
      }

      return {
        id: user._id.toString(),
        email: user.email,
        name: user.name,
      };
    }
  })
];

if (process.env.GITHUB_ID && process.env.GITHUB_SECRET) {
  providers.push(
    GithubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    })
  );
}

if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  providers.push(
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    })
  );
}

export const authOptions = {
  providers,
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  callbacks: {
    async jwt({ token, user, account }) {
      if (user) {
        if (account && account.provider !== 'credentials') {
          // OAuth login: find or create the user in database
          await dbConnect();
          let dbUser = await User.findOne({ email: user.email.toLowerCase() });
          if (!dbUser) {
            dbUser = await User.create({
              name: user.name,
              email: user.email.toLowerCase(),
              image: user.image,
            });
          } else if (user.image && !dbUser.image) {
            dbUser.image = user.image;
            await dbUser.save();
          }
          token.id = dbUser._id.toString();
          token.image = dbUser.image;
        } else {
          // Credentials login: user.id is already the MongoDB user ID
          token.id = user.id;
        }
      }
      return token;
    },
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id;
        session.user.image = token.image || session.user.image;
      }
      return session;
    }
  },
  pages: {
    signIn: '/login',
    error: '/login',
  },
  secret: process.env.NEXTAUTH_SECRET,
};
