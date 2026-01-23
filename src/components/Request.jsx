import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { addRequest, removeRequest } from "../utils/requestSlice";

const Request = () => {
  const request = useSelector((store) => store.request);
  const dispatch = useDispatch();
  const fetchReuests = async () => {
    try {
      const res = await axios.get(BASE_URL + "/user/requests/received", {
        withCredentials: true,
      });
      dispatch(addRequest(res?.data));
    } catch (error) {}
  };

  const actionHandler = async (status, _id) => {
    try {
      const res = await axios.post(
        BASE_URL + "/request/process/" + status + "/" + _id,
        {},
        { withCredentials: true },
      );
      dispatch(removeRequest(_id));
    } catch (error) {}
  };

  useEffect(() => {
    fetchReuests();
  }, []);

  if (request?.data?.length === 0) {
    return (
      <h1 className="m-5 text-2xl text-bold text-shadow-sm text-center p-30">
        ....No more Requests are pending
      </h1>
    );
  }

  return request?.data?.length ? (
    <div className="flex justify-center flex-col items-center m-2">
      <h1 className="m-5 text-2xl text-bold text-shadow-sm">REQUESTS</h1>
      {request?.data?.length &&
        request?.data?.map((item) => {
          const { photo, firstName, lastName, age, gender, about } =
            item?.fromUserId;
          return (
            <div
              key={item?._id}
              className="card card-sm card-side bg-neutral-100 shadow-md w-200"
            >
              <figure className="w-48 h-auto shrink-0 shadow-sm">
                <img
                  src={photo}
                  alt="Movie"
                  className="object-cover w-25 h-25"
                />
              </figure>
              <div className="card-body">
                <h2 className="card-title">{firstName + " " + lastName}</h2>
                <p>{age + " " + (gender || " ")}</p>
                <p>{about}</p>
                <div className="card-actions justify-end">
                  <button
                    className="btn btn-primary"
                    onClick={() => actionHandler("accepted", item?._id)}
                  >
                    Accepted
                  </button>
                  <button
                    className="btn btn-error"
                    onClick={() => actionHandler("rejected", item?._id)}
                  >
                    Rejected
                  </button>
                </div>
              </div>
            </div>
          );
        })}
    </div>
  ) : (
    <h1 className="m-5 text-2xl text-bold text-shadow-sm text-center p-30">
      ....No more Requests are pending
    </h1>
  );
};

export default Request;
