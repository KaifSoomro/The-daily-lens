type News = {
  ai: {
    summary: string;
    sentiment: object;
    tag: string[];
    region: string;
    organization: string;
  };

  category: string[];
  content: string;
  country: string[];
  creator: string[] | null;
  datatype: string;
  duplicate: boolean;
  fetched_at: string;
  id: string;
  keyword: string[];
  language: string;

  media: {
    image_url: string | null;
    video_url: string | null;
  };

  meta_description: string;
  published_at: string;

  source: {
    name: string;
    url: string;
    icon_url: string;
    priority: number;
  };

  title: string;
  url: string;
};

let allNews: News[] = [];
let latestNews: News[] = [];

const getAllNews = async () => {
  try {
    const response = await fetch(
      "https://newsdata.io/api/2/news?apikey=pub_934785c2dfa34729a75ecf98cf3c1406",
    );

    const data = await response.json();

    allNews = data?.results;
    latestNews = data?.results?.slice(0, 3);

    if (!response.ok) {
      console.log("Something went wrong in Response");
    }
  } catch (error) {
    console.log(error);
  }
};

await getAllNews();


