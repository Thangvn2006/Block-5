function FriendItem({ friend, onToggleFollow }) {
  const { id, name, age, address, isFollowing } = friend;

  return (
    <div className="friend-item">
      {name} - {age} - {address}
      <button type="button" onClick={() => onToggleFollow(id)}>
        {isFollowing ? "Unfollow" : "Follow"}
      </button>
    </div>
  );
}

export default FriendItem;
