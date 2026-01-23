// export const BASE_URL = "http://localhost:7777"; // for local
// export const BASE_URL = "/api"; // for production

export const BASE_URL = location.hostname == "localhost" ? "http://localhost:7777" : "/api"