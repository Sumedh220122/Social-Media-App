import {sanityClient} from '../../../sanity.client';
import { Comment } from "@/typings";
import { groq } from 'next-sanity';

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