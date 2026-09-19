import * as cheerio from "cheerio";
import e from "express";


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

export const scrapeJobs = async (url: string): Promise<Job[]> => {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`HTTP Error: ${response.status}`);
  }

  const html = await response.text();

  const $ = cheerio.load(html);

  const jobs: Job[] = [];

  $("a[id^='job-list-job-'][href*='/job/']").each((index, element) => {
    const title = $(element)
      .find("h2[id^='job-card-item-']")
      .text()
      .trim();

    const company = $(element)
      .find("h2[color='#222222']")
      .first()
      .text()
      .trim();

    const location = $(element)
      .find("h3[id^='location-text']")
      .text()
      .trim();

    const salary = $(element)
      .find("span[id^='salary-text']")
      .text()
      .trim();

    const datePost = $(element)
      .find("span[class^='ohgq7e-0 msklqa-9 hbsTYj']")
      .text()
      .trim();


    const logo = $(element)
      .find("img[id^='job-list-company-logo-']")
      .attr("src")
      ?.trim();


    const href = $(element).attr("href");

    if (!href) return;

    const url = new URL(href, "https://www.jobthai.com").href;

    const jobId = url.split("/").pop();

    if (!jobId) return;

    jobs.push({
      jobId,
      title,
      company,
      location,
      salary,
      url,
      datePost,
      logo
    });
  });

  return jobs;
};

