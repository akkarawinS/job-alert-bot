import * as cheerio from "cheerio";



// const response = await fetch(urlTH);


// const html = await response.text();


// const $ = cheerio.load(html);

// const jobs:Job[] = [];

// $("a[id^='job-list-job-'][href*='/job/']").each((index, element) => {

//   const title = $(element)
//     .find("h2[id^='job-card-item-']")
//     .text()
//     .trim();

//   const company = $(element)
//     .find("h2[color='#222222']")
//     .first()
//     .text()
//     .trim();

//   const location = $(element)
//     .find("h3[id^='location-text']")
//     .text()
//     .trim();

//   const salary = $(element)
//     .find("span[id^='salary-text']")
//     .text()
//     .trim();

//   const datePost = $(element)
//     .find("span[class^='ohgq7e-0 msklqa-9 hbsTYj']")
//     .text()
//     .trim();

//   const href = $(element).attr("href");

//   const url = new URL(href, "https://www.jobthai.com").href;

//   jobs.push({
//     title,
//     company,
//     location,
//     salary,
//     url,
//     datePost
//   });

// });

// console.log(jobs);

interface Job {
  jobId: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  url: string;
  datePost: string;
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
    });
  });

  return jobs;
};

// const urlTH = 'https://www.jobthai.com/%E0%B8%AB%E0%B8%B2%E0%B8%87%E0%B8%B2%E0%B8%99/%E0%B8%87%E0%B8%B2%E0%B8%99%E0%B8%84%E0%B8%AD%E0%B8%A1%E0%B8%9E%E0%B8%B4%E0%B8%A7%E0%B9%80%E0%B8%95%E0%B8%AD%E0%B8%A3%E0%B9%8C-%E0%B9%84%E0%B8%AD%E0%B8%97%E0%B8%B5,%E0%B8%87%E0%B8%B2%E0%B8%99%E0%B9%82%E0%B8%9B%E0%B8%A3%E0%B9%81%E0%B8%81%E0%B8%A3%E0%B8%A1%E0%B9%80%E0%B8%A1%E0%B8%AD%E0%B8%A3%E0%B9%8C-software-engineer'
// const searchUrl  = "https://www.jobthai.com/jobsearch/computer-it,programmer-software-engineer";

// const jobs = await scrapeJobs(searchUrl );

// // console.log(`Found ${jobs.length} jobs`);

// // jobs.forEach((job, index) => {
// //   console.log(`${index + 1}. ${job.title}`);
// //   console.log(`   Company: ${job.company}`);
// //   console.log(`   Location: ${job.location}`);
// //   console.log(`   Salary: ${job.salary}`);
// //   console.log(`   URL: ${job.url}`);
// //   console.log(`   Posted: ${job.datePost}`);
// // });


// console.log(jobs[0])