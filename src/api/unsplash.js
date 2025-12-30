import axios from "axios";

const API_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;

const instance = axios.create({
  baseURL: "https://api.unsplash.com",
  headers: {
    Authorization: `Client-ID ${API_KEY}`,
  },
});

export async function fetchImages(query, page = 1, perPage = 12) {
  const { data } = await instance.get("/search/photos", {
    params: {
      query,
      page,
      per_page: perPage,
      orientation: "landscape",
    },
  });

  return {
    results: data.results,
    totalPages: data.total_pages,
  };
}
