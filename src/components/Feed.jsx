import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { BASE_URL } from "../utils/constants";
import { addFeed } from "../utils/feedSlice";
import { useEffect } from "react";
import UserCard from "./UserCard";

const Feed = () => {
  const dispatch = useDispatch();
  const feed = useSelector((store) => store.feed);
  // console.log(feed)

  const getFeed = async () => {
    if (feed) return;
    try {
      const res = await axios.get(BASE_URL + "/user/feed", {
        withCredentials: true,
      });
      dispatch(addFeed(res?.data));
    } catch (error) {}
  };

  useEffect(() => {
    getFeed();
  }, []);
  if (feed?.data?.length === 0)
    return (
      <h1 className="text-bold text-center mt-15 text-3xl">
        OOPS, No more feeds...
      </h1>
    );
  return (
    feed?.data?.length && (
      <>
        <div className="flex justify-center pt-10">
          <UserCard user={feed?.data?.[0]} />
        </div>
      </>
    )
  );
};

export default Feed;
