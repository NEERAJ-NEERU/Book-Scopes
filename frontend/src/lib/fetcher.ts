export const fetcher = (url: string) =>
  fetch(url, {
    headers: {
      "Content-Type": "application/json",
    },
  }).then((res) => {
    if (!res.ok) {
      const error = new Error("Failed to fetch");
      throw error;
    }
    return res.json();
  });
