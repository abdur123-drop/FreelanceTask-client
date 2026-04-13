import { createBrowserRouter } from "react-router";
import Root from "../Root/Root";
import Home from "../../Pages/Home/Home";
import LogIn from "../Authentication/LogIn/LogIn";
import SignUp from "../Authentication/SignUp/SignUp";
import AddTask from "../../Pages/AddTask/AddTask";
import BrowseTask from "../../Pages/BrowseTask/BrowseTask";
import MyPostedTask from "../../Pages/MyPostedTask/MyPostedTask";
import PrivateRouter from "../PrivateRouter/PrivateRouter";
import SingleTask from "../../Pages/SingleTask/SingleTask";

const router = createBrowserRouter([
    {
        path: '/',
        Component: Root,
        children: [
            {
               index: true, 
               Component: Home 
            },
            {
                path: '/add_task',
                element: <PrivateRouter><AddTask></AddTask></PrivateRouter>
            },
            {
                path: '/browse_task',
                Component: BrowseTask
            },
            {
                path: '/my_posted_task',
                loader: ()=> fetch('https://freelance-task-server-six.vercel.app/allTask'),
                element: <PrivateRouter><MyPostedTask></MyPostedTask></PrivateRouter>
            },
            {
                path: '/browse_task/:id',
                loader: ({params})=> fetch(`https://freelance-task-server-six.vercel.app/allTask/${params.id}`),
                element: <PrivateRouter><SingleTask></SingleTask></PrivateRouter>
            }

        ]
    },
    {
        path: '/signIn',
        Component: LogIn
    },
    {
        path: '/signUp',
        Component: SignUp
    }
])

export default router;