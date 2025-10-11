import { io } from "socket.io-client";

const socket = io("https://goal-web-back-end.onrender.com"); // ✅ Your backend URL

export default socket;
import socket from "./socket";

socket.on("receive_message", (data) => {
  console.log("Received:", data);
});
