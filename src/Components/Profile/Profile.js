import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProfile } from "../../features/authSlice";

function Profile() {
  const dispatch = useDispatch();

  const { user, token } = useSelector((state) => {
    return state.auth;
  });

  useEffect(() => {
    if (token && !user) {
      dispatch(fetchProfile());
    }
  }, [token, user, dispatch]);

  return (
    <>
      <div className="profile">
        <p>{user?.firstName}</p>
      </div>
    </>
  );
}

export default Profile;


