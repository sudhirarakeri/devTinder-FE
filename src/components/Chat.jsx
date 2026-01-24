import { useEffect, useState } from "react";
import { createScoketConnection } from "../utils/socket";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import axios from "axios";
import { BASE_URL } from "../utils/constants";

const Chat = () => {
  const [newMessage, setNewMessage] = useState("");
  const [chatBox, setChatBox] = useState([]);
  const { targetUserId } = useParams();
  const user = useSelector((store) => store.user);
  const userId = user?.data?._id;

  const dateConverter = (dateProvided) => {
    const date = new Date(dateProvided);

    const options = {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    };

    const output = date.toLocaleTimeString("en-US", {
      ...options,
      timeZone: "Asia/Karachi", // Exemple pour obtenir 16:51 -> 4:51 PM
    });
    return output;
  };

  const fetchChat = async () => {
    try {
      const chat = await axios.get(BASE_URL + "/chat/" + targetUserId, {
        withCredentials: true,
      });

      const chatMessage = chat?.data?.data?.message?.map((msg) => {
        const { firstName, lastName, _id: resUserId, photo } = msg?.senderId;
        let currentUser = false;
        console.log(resUserId + " " + userId + " " + msg?.createdAt);
        if (resUserId == userId) {
          currentUser = true;
        }
        return {
          name: firstName + " " + lastName,
          text: msg?.text,
          currentUser,
          photo,
          time: dateConverter(msg?.createdAt),
        };
      });
      console.log(chatMessage);
      setChatBox(chatMessage);
    } catch (err) {}
  };

  useEffect(() => {
    fetchChat();
  }, [userId]);

  useEffect(() => {
    if (!userId) return;
    const socket = createScoketConnection();
    // As soon as the page loaded, the socket connection is made and joinChat event is emitted
    socket.emit("joinChat", {
      name: user?.data?.firstName + " " + user?.data?.lastName,
      userId,
      targetUserId,
    });

    socket.on("messageReceived", ({ name, text, userId: resUserId, photo, time }) => {
      let currentUser = false;
      if (resUserId == userId) {
        currentUser = true;
      }
      setChatBox((msg) => [...msg, { name, text, currentUser, photo, time }]);
    });

    return () => {
      socket.disconnect();
    };
  }, [userId, targetUserId]);

  const sendMessage = () => {
    const socket = createScoketConnection();

    socket.emit("sendMessage", {
      userId,
      targetUserId,
      name: user?.data?.firstName + " " + user?.data?.lastName,
      text: newMessage,
      photo: user?.data?.photo,
      time: dateConverter(new Date()),
    });
    setNewMessage("");
  };

  return (
    chatBox?.length && (
      <div className="flex items-center justify-center p-4">
        <div className="w-full max-w-xl border border-base-300 bg-base-100 rounded-box p-6 shadow-2xl">
          <h1 className="text-center mb-6 font-bold opacity-30 text-xl uppercase tracking-tighter">
            Messages
          </h1>
          <div className="h-76 overflow-y-auto pr-2">
            {chatBox?.length &&
              chatBox?.map((item, index) => {
                return item?.currentUser == false ? (
                  <div key={index} className="chat chat-start mb-4">
                    <div className="chat-image avatar">
                      <div className="w-10 rounded-full">
                        <img alt="Obi-Wan Kenobi" src={item?.photo} />
                      </div>
                    </div>
                    <div className="chat-header">
                      {item?.name}
                      <time className="text-xs opacity-50 ml-2">
                        {item?.time}
                      </time>
                    </div>
                    <div className="chat-bubble chat-bubble-primary">
                      {item?.text}
                    </div>
                    <div className="chat-footer opacity-50">Delivered</div>
                  </div>
                ) : (
                  <div key={index} className="chat chat-end">
                    <div className="chat-image avatar">
                      <div className="w-10 rounded-full">
                        <img alt="Anakin" src={item?.photo} />
                      </div>
                    </div>
                    <div className="chat-header">
                      {item?.name}
                      <time className="text-xs opacity-50 ml-2">
                        {item?.time}
                      </time>
                    </div>
                    <div className="chat-bubble chat-bubble-success">
                      {item?.text}
                    </div>
                    <div className="chat-footer opacity-50">Seen at 12:46</div>
                  </div>
                );
              })}
          </div>

          <div className="join p-6">
            <div>
              <label className="input join-item w-100">
                <input
                  type="email"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Type..."
                  required
                />
              </label>
            </div>
            <button className="btn btn-neutral join-item" onClick={sendMessage}>
              Send
            </button>
          </div>
        </div>
      </div>
    )
  );
};

export default Chat;
