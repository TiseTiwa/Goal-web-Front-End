import { io } from "socket.io-client";

const socket = io("https://goal-web-back-end-1.onrender.com"); // ✅ Your backend URL

export default socket;
import socket from "./socket";

socket.on("receive_message", (data) => {
  console.log("Received:", data);
});
