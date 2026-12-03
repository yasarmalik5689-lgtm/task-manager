const QUOTE_API_URL = "https://dummyjson.com/quotes/random";

export async function fetchDailyQuote() {
  try {
    const response = await fetch(QUOTE_API_URL);
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }
    const { quote, author } = await response.json();
    return {
      quote: quote || "Consistency beats intensity.",
      author: author || "Unknown"
    };
  } catch (error) {
    console.error("Quote fetch error:", error);
    return {
      quote: "Focus on one task at a time.",
      author: "Daily Reminder"
    };
  }
}