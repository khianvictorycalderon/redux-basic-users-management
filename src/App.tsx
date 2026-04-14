import { type RootState } from "./app/store";
import { useDispatch, useSelector } from "react-redux";

// Import the actions
import { addUser, removeUser } from "./feature/userSlice";
import { useState } from "react";

export default function App() {

  const users = useSelector((state: RootState) => state.user);
  const dispatch = useDispatch();

  const [userInput, setUserInput] = useState<string>("");

  return (
    <div className="flex h-screen w-screen items-center justify-center">
      <div className="text-center">

        <input 
          type="text"
          className="border border-black rounded-md p-2"
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
        />

        <br/>

        <button 
          className="my-2 px-6 py-2 rounded-md bg-blue-600 text-white cursor-pointer"
        >
          Add User
        </button>
        
        {users.map((user, index) => (
          <div>

          </div>
        ))}

      </div>
    </div>
  );
}