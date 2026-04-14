import { type RootState } from "./app/store";
import { useDispatch, useSelector } from "react-redux";

// Import the actions
import { addUser, removeUser } from "./feature/userSlice";

export default function App() {

  const user = useSelector((state: RootState) => state.user);
  const dispatch = useDispatch();

  return (
    <div className="flex h-screen w-screen items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold">Redux Basic User Management</h1>
      </div>
    </div>
  );
}