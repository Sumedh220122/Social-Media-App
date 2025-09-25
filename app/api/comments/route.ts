import {sanityClient} from '../../../sanity.client';
import { Comment, CommentBody } from "@/typings";
import { groq } from 'next-sanity';
import { NextResponse } from 'next/server';

const commentQuery = groq`
  *[_type == "comment" && references($tweetId)] {
    _id,
    ...
  } | order(_createdAt desc)
`;


type Data = {
    comments: Comment[]
}

export async function GET(req: Request){
    const {searchParams} = new URL(req.url)

    const tweetId = searchParams.get('tweetId')

    const comments: Comment[] = await sanityClient.fetch(
        commentQuery,
        {
            tweetId
        }
    );

    return new Response(JSON.stringify({ comments }), {
        status: 200,
        headers: {
            'Content-Type': 'application/json',
        },
    });
};

export async function POST(req: Request){
    const comment: CommentBody = await req.json();

    const mutations = {
        mutations: [
        {
            create: {
            _type: 'comment',
            comment: comment.comment,
            username: comment.username,
            profileImg: comment.profileImg,
            tweet: {
                _type: 'reference',
                _ref: comment.tweetId,
            },
            },
        },
        ],
    }

    const result = await fetch(
        `https://${process.env.NEXT_PUBLIC_SANITY_PROJECT_ID}.api.sanity.io/v2021-06-07/data/mutate/${process.env.NEXT_PUBLIC_SANITY_DATASET}`,
        {
        headers: {
            'content-type': 'application/json',
            Authorization: `Bearer ${process.env.SANITY_API_TOKEN}`,
        },
        body: JSON.stringify(mutations),
        method: 'POST',
        }
    )

    const json = await result.json()

    return NextResponse.json({ message: 'Added', result: json })
};