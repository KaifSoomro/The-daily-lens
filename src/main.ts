const news_grid = document.querySelector<HTMLDivElement>(".news-grid");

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

type NewsResponse = {
  status: string;
  total_results: number;
  results: News[];
  next_page: string | null;
};

let allNews: News[] = [];
let latestNews: News[] = [];

const getAllNews = async () => {
  try {
    const response = await fetch(
      "https://newsdata.io/api/2/news?apikey=pub_934785c2dfa34729a75ecf98cf3c1406",
    );

    const data: NewsResponse = await response.json();

    allNews = data?.results;
    latestNews = data?.results?.slice(1, 4);

    if (!response.ok) {
      console.log("Something went wrong in Response");
    }

    renderNews();
  } catch (error) {
    console.log(error);
  }
};

await getAllNews();

console.log(latestNews);

function renderNews(): void {
  if (!news_grid) {
    console.error("News grid not found!");
    return;
  }

  news_grid.innerHTML = latestNews
    .map(
      (news: News) => `
        <article class="news-card">
          <div class="news-image">
            <img
              src="${news?.media?.image_url || "/logo.png"}"
              alt="World news"
            />
            <span class="news-category">${news?.category}</span>
          </div>

          <div class="news-info">
            <div class="news-meta">
              <span>${news?.published_at}</span>
              <span>5 min read</span>
            </div>

            <h3>
              ${news?.title}
            </h3>

            <p>
               ${news?.meta_description?.slice(0, 100)}
            </p>

            <a href="#" class="read-more">Read Full Story <span>→</span></a>
          </div>
        </article>`,
    )
    .join("");
}
