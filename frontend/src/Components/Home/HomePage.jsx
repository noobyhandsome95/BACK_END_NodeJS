import "./home.css";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { getAllUsers } from "../../redux/apiRequest";
import { deleteUser } from "../../redux/apiRequest";
import { createAxios } from "../../createInstance";
import { loginSuccess } from "../../redux/authSlice";


const HomePage = () => {

  const user = useSelector((state) => state.auth.login?.currentUser);
  const userList = useSelector((state) => state.users.users?.allUsers);
  const userMsg = useSelector((state) => state.users?.msg);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  let axiosJWT = createAxios(user, dispatch, loginSuccess);

  const handleDelete = (userId) => {
    deleteUser(user?.accessToken, dispatch, userId, axiosJWT);
  };

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    } if (user?.accessToken) {
      getAllUsers(user.accessToken, dispatch, axiosJWT);
    }
  }, [user, dispatch, navigate]);

  return (
    <main className="home-container">
      <div className="home-title">User List</div>
        {`Your role: ${user?.admin ? "Admin" : "User"}`}
      <div className="home-userlist">
        {userList?.map((user) => {
          return (
            <div className="user-container" key={user.username}>
              <div className="home-user">{user.username}</div>
              <div className="delete-user"
                  onClick={() => handleDelete(user._id)}>
                  Delete
                </div>
            </div>
          );
        })}
      </div>
      {userMsg}
    </main>
  );
};

export default HomePage;
