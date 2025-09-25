import Head from "next/head";
import Sidebar from "@/components/Sidebar";
import Feed from "@/components/Feed";
import Widgets from "@/components/Widgets";
import { fetchTweets } from "@/utils/fetchTweets";
import { Toaster } from "react-hot-toast";
import SessionWrapper from "@/components/SessionWrapper";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

export default async function Home() {

  const tweets = await fetchTweets();

  return (
    <SessionWrapper>
      <div className="mx-auto lg:max-w-6xl max-h-screen overflow-hidden">
        <Head>
          <title>Twitter 2.0</title>
        </Head>

        <Toaster/>

        <main className="grid grid-cols-9">
            <Sidebar/>

            <Feed tweets ={tweets}/>

            <Widgets/>
        </main>
      </div>
    </SessionWrapper>
  );
}
