import Head from "next/head";
import Sidebar from "@/components/Sidebar";
import Feed from "@/components/Feed";
import Widgets from "@/components/Widgets";
import { fetchTweets } from "@/utils/fetchTweets";

export default async function Home() {

  const tweets = await fetchTweets();

  return (
    <div className="mx-auto lg:max-w-6xl max-h-screen overflow-hidden">
      <Head>
        <title>Twiiter 2.0</title>
      </Head>

      <main className="grid grid-cols-9">
          <Sidebar/>

          <Feed tweets ={tweets}/>

          <Widgets/>
      </main>

    </div>
  );
}
