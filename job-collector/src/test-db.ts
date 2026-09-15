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
  .select("*");

console.log("data:", data);
console.log("error:", error);