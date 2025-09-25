import {sanityClient} from '../../../sanity.client';
import { Tweet, TweetBody } from "@/typings";
import { groq } from 'next-sanity';
import { NextResponse } from 'next/server';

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

export async function POST(
    req: Request
){
    const data: TweetBody = await req.json();

    const mutations = {
        mutations : [
            {
                "create": {
                    _type :'tweet',
                    text: data.text,
                    username: data.username,
                    blockTweet: false,
                    profileImg: data.profileImg,
                    image: data.image
                }
            }
        ]
    }

    

    const apiEndpoint = `https://${process.env.NEXT_PUBLIC_SANITY_PROJECT_ID}.api.sanity.io/v2025-02-19/data/mutate/${process.env.NEXT_PUBLIC_SANITY_DATASET}`

    const result = await fetch(apiEndpoint, {
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${process.env.SANITY_API_TOKEN}`
        },
        body: JSON.stringify(mutations),
        method: 'POST'
    })

    const json = await result.json();

    return NextResponse.json({ message: 'Added', result: json })
}