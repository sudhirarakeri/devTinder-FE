import { useState } from "react";
import UserCard from "./UserCard";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";

const EditProfile = ({ user }) => {
  console.log(user);
  let [firstName, setFirstName] = useState(user?.firstName);
  let [lastName, setLastName] = useState(user?.lastName);
  let [age, setAge] = useState(user?.age);
  let [about, setAbout] = useState(user?.about);
  let [photo, setPhoto] = useState(user?.photo);
  let [gender, setGender] = useState(user?.gender);
  let [error, setError] = useState("");
  let [showSaveToast, setShowSaveToast] = useState(false);
  const dispatch = useDispatch();

  const handleEditUser = async () => {
    setError("");
    try {
      const res = await axios.patch(
        BASE_URL + "/profile/edit",
        {
          firstName,
          lastName,
          about,
          age,
          gender,
          photo,
        },
        {
          withCredentials: true,
        },
      );
      dispatch(addUser(res?.data));
      setShowSaveToast(true);
      setTimeout(() => {
        setShowSaveToast(false);
      }, 3000);
    } catch (err) {
      setError(err?.response?.data);
    }
  };

  return (
    <div className="flex items-center justify-center pt-5">
      <div className="card bg-neutral-600 text-white w-96 shadow-sm mr-5">
        <div className="card-body">
          <h2 className="card-title justify-center">Login Page</h2>
          <fieldset className="fieldset">
            <legend className="fieldset-legend text-white">First name</legend>
            <input
              type="text"
              className="input text-neutral text-neutral"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
          </fieldset>
          <fieldset className="fieldset">
            <legend className="fieldset-legend text-white">Last name</legend>
            <input
              type="text"
              className="input text-neutral"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </fieldset>
          <fieldset className="fieldset">
            <legend className="fieldset-legend text-white">Age</legend>
            <input
              type="text"
              className="input text-neutral"
              value={age}
              onChange={(e) => setAge(e.target.value)}
            />
          </fieldset>
          <fieldset className="fieldset">
            <legend className="fieldset-legend text-white">Gender</legend>
            <input
              type="text"
              className="input text-neutral"
              value={gender}
              onChange={(e) => setGender(e.target.value)}
            />
          </fieldset>
          <fieldset className="fieldset">
            <legend className="fieldset-legend text-white">About</legend>
            <input
              type="text"
              className="input text-neutral"
              value={about}
              onChange={(e) => setAbout(e.target.value)}
            />
          </fieldset>
          <fieldset className="fieldset">
            <legend className="fieldset-legend text-white">Photo URL</legend>
            <input
              type="text"
              className="input text-neutral"
              value={photo}
              onChange={(e) => setPhoto(e.target.value)}
            />
          </fieldset>
          <p className="text-red-500">{error}</p>
          <div className="card-actions justify-center">
            <button className="btn btn-primary" onClick={handleEditUser}>
              Save Profile
            </button>
          </div>
        </div>
      </div>

      <UserCard user={{ firstName, lastName, about, age, gender, photo }} />
      {showSaveToast && (
        <div className="toast toast-top toast-center pt-10">
          <div className="alert alert-success">
            <span>Profile saved successfully.</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default EditProfile;
