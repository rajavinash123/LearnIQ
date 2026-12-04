import { useAuth } from "../hooks/useAuth";

const Logout = () => {

  // AuthContext se handlerLogout function le rahe hain
  const { handlerLogout } = useAuth();


  // Logout button click hone par ye function chalega
  const logicHandler = async () => {

    try {

      // AuthContext ka logout handler call
      //
      // handlerLogout()
      //       ↓
      // auth.api.js ka logout()
      //       ↓
      // POST /api/auth/logout
      //       ↓
      // Backend token cookie clear karega
      const response = await handlerLogout();

      console.log("Logout successfully:", response);

    } catch (err) {

      // Logout fail hone par error
      console.log("Error for logout:", err);

    }
  };


  return (
    <div>

      <button onClick={logicHandler}>
        Logout
      </button>

    </div>
  );
};

export default Logout;