import * as cheerio from "cheerio";

const url =
  "https://www.jobthai.com/jobsearch/computer-it,web-developer";

const response = await fetch(url);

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

$("a[id^='job-list-job-']").each((index, element) => {

  const title = $(element)
    .find("h2[id^='job-card-item-']")
    .text();

  const company = $(element)
    .find("h2[color='#222222']")
    .first()
    .text();

  console.log({
    title,
    company
  });

});