# TinyCut 🔗
> **TinyCut** is a state-of-the-art, premium URL Shortener and Visitor Geolocation Analytics Engine built with Next.js, Auth.js, and MongoDB.

<marquee>TinyCut transforms long, cumbersome links into short, memorable codes, while tracking visitor analytics (device, browser, referrer, and country-level IP geolocation) in real time.
</marquee>
---

## 🚀 Key Features

*   ⚡ **Instant Redirections**: High-performance routing system that resolves short codes and redirects visitors in milliseconds.
*   📊 **Visitor Traffic Analytics**: Real-time geolocation tracking (country, region, city), browser detection, device breakdown, and referrer analytics.
*   🎨 **Premium Responsive UI**: Sleek dark and light mode themes built using Tailwind CSS, glassmorphism design patterns, and micro-animations.
*   ⚙️ **Dashboard CRUD**: Full control over your links. Authenticated users can modify target URLs, update titles, search, delete links, and view detailed metrics.
*   🔐 **Secure User Authentication**: Integrated custom register/login flow alongside **Google** and **GitHub** OAuth providers via NextAuth.js (Auth.js).

---

## 🛠️ Technology Stack

*   **Framework**: [Next.js](https://nextjs.org/) (App Router)
*   **Database**: [MongoDB](https://www.mongodb.com/) with [Mongoose ODM](https://mongoosejs.com/)
*   **Authentication**: [NextAuth.js](https://next-auth.js.org/) (Auth.js)
*   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
*   **Icons**: [Lucide React](https://lucide.dev/)
*   **Geolocation service**: [FreeIPAPI](https://freeipapi.com/)

---

## ⚙️ Environment Configuration

Create a `.env` file in the root directory and configure the following variables:

```env
# MongoDB Connection
MONGODB_URI=mongodb://127.0.0.1:27017/url-shortener

# NextAuth Config
NEXTAUTH_SECRET=your_super_secret_hash_here
NEXTAUTH_URL=http://localhost:3000

# Google OAuth Credentials
GOOGLE_CLIENT_ID=your_google_client_id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your_google_client_secret

# GitHub OAuth Credentials
GITHUB_ID=your_github_client_id
GITHUB_SECRET=your_github_client_secret
```

> [!TIP]
> You can generate a secure `NEXTAUTH_SECRET` key by running:
> ```bash
> openssl rand -base64 32
> ```

---

## 🔑 OAuth Provider Setup Guide

### 1. Google Authentication Setup
To configure Google Login for the application:
1.  Go to the [Google Cloud Console](https://console.cloud.google.com/).
2.  Create a new project or select an existing one.
3.  Navigate to **APIs & Services** > **Credentials**.
4.  Configure the **OAuth consent screen** (external type) and fill in the required fields.
5.  Go back to **Credentials**, click **Create Credentials**, and select **OAuth client ID**.
6.  Choose **Web application** as the Application Type.
7.  Add Authorized redirect URIs:
    *   Development: `http://localhost:3000/api/auth/callback/google`
    *   Production: `https://your-domain.com/api/auth/callback/google`
8.  Click **Create** and copy the **Client ID** and **Client Secret**.
9.  Paste these credentials into your `.env` file as `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`.

### 2. GitHub Authentication Setup
To configure GitHub Login:
1.  Log in to your GitHub account and navigate to **Settings** > **Developer settings** > **OAuth Apps**.
2.  Click **Register a new application**.
3.  Fill in the application details:
    *   Homepage URL: `http://localhost:3000`
    *   Authorization callback URL: `http://localhost:3000/api/auth/callback/github`
4.  Click **Register application**.
5.  Generate a new client secret and copy both the **Client ID** and **Client Secret**.
6.  Paste these credentials into your `.env` file as `GITHUB_ID` and `GITHUB_SECRET`.

---

## 🏃 Getting Started

Follow these steps to run TinyCut locally:

1.  **Clone the Repository**:
    ```bash
    git clone <repository_url>
    cd url-shortener
    ```

2.  **Install Dependencies**:
    ```bash
    npm install
    ```

3.  **Run MongoDB locally or connect to Atlas**:
    Ensure MongoDB is running locally at `mongodb://127.0.0.1:27017` or update the connection string in your `.env` file.

4.  **Start the Development Server**:
    ```bash
    npm run dev
    ```

5.  **Access the App**:
    Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📈 Database Schema Structure

```mermaid
erDiagram
    User {
        ObjectId id PK
        string name
        string email UK
        string password "Optional for OAuth users"
        string image
        date createdAt
    }
    ShortUrl {
        ObjectId id PK
        string originalUrl
        string shortCode UK
        string title
        ObjectId userId FK "Optional for anonymous users"
        number clicks
        date createdAt
        Array analytics
    }
    AnalyticsRecord {
        string ip
        string country
        string countryCode
        string region
        string city
        string device
        string browser
        string referrer
        date timestamp
    }
    User ||--o{ ShortUrl : "creates"
    ShortUrl ||--o{ AnalyticsRecord : "records"
```

-----------

<center><h2><b>&copy; TinyCut URL Shortener. Built with ❤️ for users.</b></h2><centre>
