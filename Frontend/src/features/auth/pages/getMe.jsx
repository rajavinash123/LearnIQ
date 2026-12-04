import { useAuth } from "../hooks/useAuth";

const GetMe = () => {

  // AuthContext se handlerGetMe function le rahe hain
  const { handlerGetMe } = useAuth();

  // Get current logged-in user
  const getCurrentUser = async () => {

    try {

      // handlerGetMe async function hai
      // isliye uska result lene ke liye await
      const response = await handlerGetMe();

      console.log("GetMe successfully:", response);

    } catch (err) {

      console.log("Error in GetMe:", err);

    }
  };

  return (
    <div>

      <button onClick={getCurrentUser}>
        Get Me
      </button>

    </div>
  );
};

export default GetMe;