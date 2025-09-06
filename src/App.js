import { Provider } from "react-redux";
import "./App.css";
import Body from "./components/Body";
import Head from "./components/Head";

import store from "./utils/store";
import { createBrowserRouter } from "react-router-dom";

import { RouterProvider } from "react-router-dom";
import { Children } from "react";
import MainConatiner from "./components/MainConatiner";
import WatchPage from "./components/WatchPage";

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <Body />,
    children: [
      {
        path: "/",
        element: <MainConatiner />,
      },
      {
        path: "watch",
        element: <WatchPage />,
      },
    ],
  }]);

function App() {
  return (
    <div>
      <Provider store={store}>
        <Head />
        <RouterProvider router={appRouter} />
      </Provider>
      {
        //** Head
        //   Body
        //     sidebar
        //      menuitems
        //       MainConatiner
        //      ButtonList
        //      VideosCOnatiner
        //      VideoCard */
      }
    </div>
  );
}

export default App;
