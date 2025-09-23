import {sanityClient} from '../../../sanity.client';
import { Tweet } from "@/typings";
import { groq } from 'next-sanity';

const feedQuery = groq`
    *[_type == "tweet" && !blockTweet]{
    _id,
    ...
    } | order(_createdAt desc)
`

type Data = {
    tweets: Tweet[]
}

export async function GET(){
    const tweets: Tweet[] = await sanityClient.fetch(feedQuery);

    return new Response(JSON.stringify({ tweets }), {
        status: 200,
        headers: {
            'Content-Type': 'application/json',
        },
    });
};