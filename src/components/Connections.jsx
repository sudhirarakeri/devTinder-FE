import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addConnections } from "../utils/connectionsSlice";
import { Link } from "react-router-dom";

const Connections = () => {
  const connection = useSelector((store) => store.connection);
  const dispatch = useDispatch();
  const getConnections = async () => {
    try {
      const res = await axios.get(BASE_URL + "/user/connections", {
        withCredentials: true,
      });

      dispatch(addConnections(res?.data));
    } catch (error) {}
  };

  useEffect(() => {
    getConnections();
  }, []);

  if (connection?.data?.length === 0)
    return (
      <h6 className="text-bold p-5 text-3xl text-center p-30">
        No connections till now..!
      </h6>
    );
  return (
    connection?.data?.length && (
      <div className="text-center">
        <h6 className="text-bold p-5 text-3xl">Connections</h6>
        <div>
          {connection?.data?.map((item) => {
            return (
              <div
                key={item?._id}
                className="flex text-left bg-neutral-600 rounded-md text-white shadow-md w-250 mx-auto p-5 m-5"
              >
                <div>
                  <figure className="w-30">
                    <img
                      src={item?.photo}
                      className="object-cover w-30 h-30 rounded-full"
                    ></img>
                  </figure>
                </div>
                <div>
                  <div className="text-left text-1xl ml-5">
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
                <div className="">
                  <Link to={"/chat/" + item?._id}>
                    <button className="btn btn-warning">chat</button>
                  </Link>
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
