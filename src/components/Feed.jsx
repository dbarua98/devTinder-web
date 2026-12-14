import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addFeed } from "../utils/feedSlice";
import { useEffect } from "react";
import UserCard from "./UserCard";

const Feed = () => {
  const feed = useSelector((store) => store.feed);
  const dispatch = useDispatch();

  useEffect(() => {
    if (feed) return; // already loaded

    const getFeed = async () => {
      try {
        const res = await axios.get(BASE_URL + "/feed", {
          withCredentials: true,
        });
        // Your sample response has `users` at the top level.
        // If your backend nests it under `data`, use res.data.data.users instead.
        dispatch(addFeed(res?.data?.users ?? []));
      } catch (err) {
        console.error("Failed to load feed:", err);
      }
    };

    getFeed();
  }, [feed, dispatch]);

  if (!feed) return null; // still loading

  if (feed.length === 0) {
    return <p className="text-center my-10">No more profiles to show.</p>;
  }

  return (
    <div className="flex justify-center my-10">
      <UserCard user={feed[0]} />
    </div>
  );
};

export default Feed;