import io from "socket.io-client";
import { BASE_URL } from "./constants";

export const createScoketConnection = () => {
  if (location.hostname == "localhost") { // for localhost
    return io(BASE_URL);
  } else { // for Production not undertand niginx that's why need create this configuration
    return io("/", { path: "/api/socket.io" });
  }
};
