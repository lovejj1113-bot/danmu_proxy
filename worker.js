export default {
  async fetch(request) {
    const url = new URL(request.url);
    url.hostname = "danmu-api-nine-gilt.vercel.app";
    return fetch(new Request(url, request));
  }
};
