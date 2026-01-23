import axios from "axios";
import { useDispatch } from "react-redux";
import { removeUserFromFeed } from "../utils/feedSlice";
import { BASE_URL } from "../utils/constants";

const UserCard = ({ user = {} }) => {
  const { _id, photo, firstName, lastName, about, age, gender } = user;
  const dispatch = useDispatch();

  const actionFeedConnection = async (status, userId) => {
    try {
      const res = await axios.post(
        BASE_URL + "/request/send/" + status + "/" + userId,
        {},
        { withCredentials: true },
      );
      dispatch(removeUserFromFeed(userId));
    } catch (error) {}
  };

  return (
    user && (
      <div className="card bg-neutral-900 w-96 shadow-sm text-white">
        <figure>
          <img
            src={photo}
            alt="photo"
            className="object-cover w-60 h-70 pt-10"
          />
        </figure>
        <div className="card-body flex items-center justify-center">
          <h2 className="card-title">{firstName + " " + lastName}</h2>
          <p>{(age || "") + " " + (gender || "")}</p>
          <p>{about}</p>
          <div className="card-actions justify-center">
            <button
              className="btn btn-primary"
              onClick={() => actionFeedConnection("ignored", _id)}
            >
              Ignore
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => actionFeedConnection("interested", _id)}
            >
              Interested
            </button>
          </div>
        </div>
      </div>
    )
  );
};

export default UserCard;
