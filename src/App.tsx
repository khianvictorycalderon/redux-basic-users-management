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
        
        <table className="
          border border-collapse 
          [&_td]:border [&_td]:p-2
          [&_th]:border [&_th]:p-2
          ">
          <thead>
            <tr>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr>
                <td>{user.first_name}</td>
                <td>{user.last_name}</td>
                <td>
                  <button
                    className="px-6 py-2 rounded-md bg-red-600 text-white cursor-pointer"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
  );
}