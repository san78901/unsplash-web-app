import * as React from "react";
import {
  Link,
  Outlet,
  createRootRouteWithContext,
} from "@tanstack/react-router";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import type { QueryClient } from "@tanstack/react-query";

export const Route = createRootRouteWithContext<{
  queryClient: QueryClient;
}>()({
  component: RootComponent,
});

function RootComponent() {
  const [searchParameter, setSearchParameter] = React.useState("");

  const handleClick = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchParameter(e.target.value);
  };
  return (
    <React.Fragment>
      <nav className="flex items-center justify-between h-16 px-3 bg-purple-400 sticky inset-0 z-10 text-white">
        <Link to="/" className="text-2xl">
          Gallery
        </Link>
        <div>
          <input
            type="search"
            placeholder="Enter your Search"
            className="border-black border-2 mx-2 px-4 py-1 outline text-xl bg-white rounded-md text-black"
            value={searchParameter}
            onChange={handleClick}
          />
          <Link
            to="/search"
            search={{ query: searchParameter }}
            className="bg-yellow-400 px-4 py-2 rounded-md"
          >
            Search
          </Link>
        </div>
      </nav>
      <Outlet />
      <TanStackRouterDevtools />
      <ReactQueryDevtools />
    </React.Fragment>
  );
}
