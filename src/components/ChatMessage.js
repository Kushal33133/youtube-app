import React from "react";

const ChatMessage = ({name,message}) => {
  return (
    <div className="flex gap-2 border border-gray-400 p-2 m-2 rounded-lg item-center shadow-sm">
      <img
        className="h-8"
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQm9GzTlYccwnEuuK7rE-X4mRuo-A6ere51_g&s"
        alt="user icon"
      />
      <span className="font-bold text-lg">{name}</span>
      <span>{message}</span>
      
    </div>
  );
};

export default ChatMessage;
