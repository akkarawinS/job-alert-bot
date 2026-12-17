import * as cheerio from "cheerio";


interface Job {
  jobId: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  url: string;
  datePost: string;
  logo: string | undefined;
}


const html = await response.text();

const $ = cheerio.load(html);

const cards = $("[data-job-card]");
console.log("founded card", cards.length);

cards.slice(0, 3).each((_index, element) => {
  const card = $(element);
  const titleLink = card.find("a[data-job-title]").first();
  const href = titleLink.attr("href");

  console.log({
    title: titleLink.text().trim(),
    url: href ? new URL(href, response.url).href : undefined,
  });
});