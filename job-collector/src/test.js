import * as cheerio from "cheerio";

const url =
  "https://www.jobthai.com/jobsearch/computer-it,programmer-software-engineer";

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
  
  const salary = $(element)
    .find("h2[id^='job-card-item-']")
    .text();

  const datePost = $(element)
    .find("span[class^='ohgq7e-0 msklqa-9 hbsTYj']")
    .text();

  const href = $(element).attr("href");

  const url = new URL(href, "https://www.jobthai.com").href;


  console.log({
    title,
    company,
    url,
    datePost
  });

});





//จดไว้เรียนรู้
// const company = $("a[id^='job-list-job-']").each((i,e) =>{
//   title = $(e).find("h2[id^='job-card-item-']").text
//   console.log({title})
// })


// console.log(company)