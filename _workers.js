export default {
  async fetch(request, env) {

    // 原来的 Workers 地址
    const TARGET = "https://nuojiji-relay.menticrux.workers.dev";

    const url = new URL(request.url);

    // 拼接原始请求路径和参数
    const targetUrl = new URL(
      url.pathname + url.search,
      TARGET
    );

    // 创建新的转发请求
    const newRequest = new Request(
      targetUrl,
      request
    );

    // 转发给原 Worker
    return fetch(newRequest);
  }
};
