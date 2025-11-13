import React, { use, useState } from "react";
import { updateProfile } from "firebase/auth";
import { toast } from "react-hot-toast";
import { AuthContext } from "../../context/AuthContext/AuthContext";


const MyProfile = () => {
  const { user } = use(AuthContext);

  console.log(user.metadata.creationTime);
  console.log(user.metadata.lastSignInTime);
  const [name, setName] = useState(user?.displayName || "");
  const [photo, setPhoto] = useState(user?.photoURL || "");
  const [loading, setLoading] = useState(false);
  const[verified,setVerified]=useState(false);
  const [edit, setEdit] = useState(false);

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    setLoading(true);

    updateProfile(user, { displayName: name, photoURL: photo })
      .then(() => {
        toast.success("Profile Updated!");
        setEdit(false);
      })
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 card bg-base-100 shadow-xl p-6 my-8">
      <h2 className="text-3xl font-bold text-center mb-6">My Profile</h2>

      <div className="flex flex-col items-center justify-around gap-2">
        <img
          src={photo || "https://upload.wikimedia.org/wikipedia/commons/9/99/Sample_User_Icon.png"}
          alt="Profile"
          className="w-36 h-36 shadow-md mb-8"
        />
        <div className="flex flex-col">
        <p className="font-semibold text-sm  md:text-xl">Name: {name || "No Name"}</p>
        <p className="font-semibold text-sm  md:text-xl">Email: {user?.email}</p>
        <p className="font-semibold text-sm  md:text-xl">Verified: {verified ? "Not Verified":"Verified"}</p>
        <p className="font-semibold text-sm  md:text-xl">Creation Time: {user.metadata.creationTime}</p>
        <p className="font-semibold text-sm  md:text-xl">Last SignIn: {user.metadata.lastSignInTime}</p>
        </div>
      </div>

      {!edit ? (
        <button
          onClick={() => setEdit(true)}
          className="btn btn-neutral w-full mt-6"
        >
          Update Profile
        </button>
      ) : (
        <form onSubmit={handleUpdateProfile} className="mt-6 space-y-3">
          <div>
            <label className="label font-medium">Name</label>
            <input
              type="text"
              value={name}
              className="input input-bordered w-full"
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div>
            <label className="label font-medium">Photo URL</label>
            <input
              type="text"
              value={photo}
              className="input input-bordered w-full"
              onChange={(e) => setPhoto(e.target.value)}
            />
          </div>

          <div className="flex gap-3 flex-col">
            <button
              type="submit"
              className="btn btn-primary w-full"
              disabled={loading}
            >
              {loading ? "Saving..." : "Save Changes"}
            </button>

            <button
              type="button"
              onClick={() => setEdit(false)}
              className="btn btn-ghost w-full border border-black"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default MyProfile;
