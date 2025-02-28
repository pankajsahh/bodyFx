import CONSTANTS from "./constant";

export function getApi(url, params = {}) {
  var headers = new Headers();
  headers.append("Content-Type", "application/json");
  headers.append("Accept", "application/json");
  headers.append("platform", "web");
  const requestOptions = {
    method: "GET",
    headers,
  };
  url = new URL(url);
  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.append(key, value);
  });
  return fetch(url, requestOptions)
    .then((response) => response.text())
    .then((result) => {
      return result;
    })
    .catch((error) => console.log("error", error));
}

export function postApi(url, body = null) {
  var headers = new Headers();
  headers.append("Content-Type", "application/json");
  headers.append("Accept", "application/json");

  const requestOptions = {
    method: "POST",
    headers,
    body: body ? JSON.stringify(body) : body,
    redirect: "follow",
  };

  return fetch(url, requestOptions)
    .then((response) => response.json())
    .then((result) => {
      return result;
    })
    .catch((error) => console.log("error", error));
}
