import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addConnections } from "../utils/connectionsSlice";

const Connections = () => {
  const connection = useSelector((store) => store.connection);
  const dispatch = useDispatch();
  console.log("con", connection);
  const getConnections = async () => {
    try {
      const res = await axios.get(BASE_URL + "/user/connections", {
        withCredentials: true,
      });

      console.log(res);
      dispatch(addConnections(res?.data));
    } catch (error) {}
  };

  useEffect(() => {
    getConnections();
  }, []);
  return (
    connection?.data?.length && (
      <div className="text-center">
        <h6 className="text-bold p-5 text-3xl">Connections</h6>
        <div>
          {connection?.data?.map((item) => {
            return (
              <div
                key={item?._id}
                className="flex bg-neutral-600 rounded-md text-white shadow-md w-250 mx-auto p-5"
              >
                <div>
                  <img
                    src={item?.photo}
                    width="50%"
                    className="rounded-full"
                  ></img>
                </div>
                <div className="text-left text-1xl">
                  <h1 className="text-white text-2xl text-bold">
                    {item?.firstName + " " + item?.lastName}
                  </h1>
                  <p>
                    {item?.age &&
                      item?.gender &&
                      item?.age + " " + item?.gender}
                  </p>
                  <p>{item?.about}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    )
  );
};

export default Connections;
