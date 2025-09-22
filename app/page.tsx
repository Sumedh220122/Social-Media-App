import Head from "next/head";
import Sidebar from "@/components/Sidebar";
import Feed from "@/components/Feed";
import Widgets from "@/components/Widgets";
import { GetServerSideProps } from "next";
import { fetchTweets } from "@/utils/fetchTweets";

export default function Home() {
  return (
    <div className="mx-auto lg:max-w-6xl max-h-screen overflow-hidden">
      <Head>
        <title>Twiiter 2.0</title>
      </Head>

      <main className="grid grid-cols-9">
          <Sidebar/>

          <Feed/>

          <Widgets/>
      </main>

    </div>
  );
}

export const getServerSideProps: GetServerSideProps = async (context) =>{
  const tweets = await fetchTweets
  return {
    props: {

    }
  }
}
