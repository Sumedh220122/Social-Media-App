import { useEffect } from 'react';

interface Props{
    screenName: string,
}

const TimelineEmbed = () => {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://platform.twitter.com/widgets.js';
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <div>
      <a
        className="twitter-timeline"
        href="https://twitter.com/imVKohli?ref_src=twsrc%5Etfw"
        data-height="600"
      >
        Tweets by @XDevelopers
      </a>
    </div>
  );
};

export default TimelineEmbed;
