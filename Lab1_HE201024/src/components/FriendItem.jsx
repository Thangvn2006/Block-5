function FriendItem({ friend, onToggleFollow }) {
  const { id, name, age, address, isFollowing } = friend;

  return (
    <div className="friend-item">
      <p>
        <strong>Name:</strong> {name}
      </p>
      <p>
        <strong>Age:</strong> {age}
      </p>
      <p>
        <strong>Address:</strong> {address}
      </p>
      <button type="button" onClick={() => onToggleFollow(id)}>
        {isFollowing ? "Unfollow" : "Follow"}
      </button>
    </div>
  );
}

export default FriendItem;
