import Users from './getUsers/Users';
import AddUser from './addUser/AddUser';
import UpdateUser from './updateUser/UpdateUser';
import DeleteUser from './deleteUser/DeleteUser';
import { createBrowserRouter, RouterProvider } from "react-router-dom";

const router = createBrowserRouter([
  { path: "/", element: <Users /> },
  { path: "/add", element: <AddUser /> },
  { path: "/update/:id", element: <UpdateUser /> },
  { path: "/delete/:id", element: <DeleteUser /> }
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;