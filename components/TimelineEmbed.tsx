import { useSession } from 'next-auth/react';
import { useEffect } from 'react';

const TimelineEmbed = () => {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://platform.twitter.com/widgets.js';
    script.async = true;
    document.body.appendChild(script);
  }, []);

  const {data: session} = useSession();

  return (
    <div className='mt-4 flex justify-center'>
      <a
        className="twitter-timeline"
        href={`https://twitter.com/sumedhr7?ref_src=twsrc%5Etfw`}
        data-height="600"
      >
        Tweets by {session?.user?.name || "elonmusk"}
      </a>
    </div>
  );
};

export default TimelineEmbed;
