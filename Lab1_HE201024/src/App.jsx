import { useState } from "react";
import "./App.css";
import studentProfile from "./datas/student";
import friendsData from "./datas/friends";
import StudentCard from "./components/StudentCard";
import FriendList from "./components/FriendList";

function App() {
  const [isOnline, setIsOnline] = useState(studentProfile.isOnline);
  const [friendList, setFriendList] = useState(friendsData);

  const handleToggleStatus = () => {
    setIsOnline((prevStatus) => !prevStatus);
  };

  const handleToggleFollow = async (friendId) => {
    const updatedFriends = friendList.map((friend) =>
      friend.id === friendId
        ? { ...friend, isFollowing: !friend.isFollowing }
        : friend
    );

    setFriendList(updatedFriends);

    try {
      await fetch("/api/friends", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedFriends),
      });
    } catch (error) {
      console.error("Failed to update friends.js:", error);
    }
  };

  return (
    <div className="profile-card">
      <StudentCard
        student={studentProfile}
        isOnline={isOnline}
        onToggleStatus={handleToggleStatus}
      />
      <FriendList
        friends={friendList}
        onToggleFollow={handleToggleFollow}
      />
    </div>
  );
}

export default App;
