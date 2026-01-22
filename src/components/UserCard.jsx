const UserCard = ({ user = {} }) => {
  const { photo, firstName, lastName, about, age, gender } = user;
  return (
    user && (
      <div className="card bg-neutral-900 w-96 shadow-sm text-white">
        <figure>
          <img src={photo} alt="photo" width="100%" />
        </figure>
        <div className="card-body flex items-center justify-center">
          <h2 className="card-title">{firstName + " " + lastName}</h2>
          <p>{(age || "") + " " + (gender || "")}</p>
          <p>{about}</p>
          <div className="card-actions justify-center">
            <button className="btn btn-primary">Ignore</button>
            <button className="btn btn-secondary">Interested</button>
          </div>
        </div>
      </div>
    )
  );
};

export default UserCard;
