import "dotenv/config";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error("Supabase env is missing");
}

const supabase = createClient(
  supabaseUrl,
  supabaseKey
);

const { data, error } = await supabase
  .from("jobs")
  .insert({
    id: "2",
    title: "Test Developer",
    company: "Test Company",
    location: "Bangkok",
    salary: "30,000 THB",
    url: "https://example.com",
    date_post: "Sep 16, 2026"
  })
  .select();

console.log("data:", data);
console.log("error:", error);

