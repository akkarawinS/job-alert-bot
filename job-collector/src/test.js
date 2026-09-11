import * as cheerio from "cheerio";

const url = "https://www.jobthai.com/jobsearch/computer-it,programmer-software-engineer";

const urlTH = 'https://www.jobthai.com/%E0%B8%AB%E0%B8%B2%E0%B8%87%E0%B8%B2%E0%B8%99/%E0%B8%87%E0%B8%B2%E0%B8%99%E0%B8%84%E0%B8%AD%E0%B8%A1%E0%B8%9E%E0%B8%B4%E0%B8%A7%E0%B9%80%E0%B8%95%E0%B8%AD%E0%B8%A3%E0%B9%8C-%E0%B9%84%E0%B8%AD%E0%B8%97%E0%B8%B5,%E0%B8%87%E0%B8%B2%E0%B8%99%E0%B9%82%E0%B8%9B%E0%B8%A3%E0%B9%81%E0%B8%81%E0%B8%A3%E0%B8%A1%E0%B9%80%E0%B8%A1%E0%B8%AD%E0%B8%A3%E0%B9%8C-software-engineer'

const response = await fetch(urlTH);

// console.log(response.status);

const html = await response.text();

// console.log(html.length);
// console.log(html.slice(0, 500));

const $ = cheerio.load(html);

// console.log($("body").text().slice(0, 2000));

// $("h2").each((index, element) => {
//   console.log($(element).toString());
// });

// $("h2[id^='job-card-item-']").each((index, element) => {
//   const title = $(element).text();

//   console.log({
//     index,
//     title,
//   });
// });

const jobs = [];

// $("a[id^='job-list-job-']").each((index, element) => {

//   const title = $(element)
//     .find("h2[id^='job-card-item-']")
//     .text();

//   const company = $(element)
//     .find("h2[color='#222222']")
//     .first()
//     .text();
  
//   const location = $(element)
//     .find("h3[id^='location-text']")
//     .text();
  
//   const salary = $(element)
//     .find("span[id^='salary-text']")
//     .text();

//   const datePost = $(element)
//     .find("span[class^='ohgq7e-0 msklqa-9 hbsTYj']")
//     .text();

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

// $("a[id^='job-list-job-']").each((index, element) => {
//   console.log("INDEX:", index);
//   console.log("ID:", $(element).attr("id"));
//   console.log("HREF:", $(element).attr("href"));
//   console.log("----------------");
// });


// console.log(jobs)

// Filter Dev job
// const developerJobs = jobs.filter(job =>
//   job.title.toLowerCase().includes("developer")
// );

// console.log(developerJobs);



//จดไว้เรียนรู้
// const company = $("a[id^='job-list-job-']").each((i,e) =>{
//   title = $(e).find("h2[id^='job-card-item-']").text
//   console.log({title})
// })


// console.log(company)




const jobs = [];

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

  const url = new URL(href, "https://www.jobthai.com").href;

  jobs.push({
    title,
    company,
    location,
    salary,
    url,
    datePost
  });

});

console.log(jobs);