import FriendItem from "./FriendItem";

function FriendList({ friends, onToggleFollow }) {
  return (
    <div className="friends-section">
      <h3>My Friends</h3>
      <div className="friend-list">
        {friends.map((friend) => (
          <FriendItem
            key={friend.id}
            friend={friend}
            onToggleFollow={onToggleFollow}
          />
        ))}
      </div>
    </div>
  );
}

export default FriendList;
