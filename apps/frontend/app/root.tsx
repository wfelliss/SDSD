import {
  Links,
  LinksFunction,
  MetaFunction,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import stylesheet from "./tailwind.css?url";
import { Providers } from "./lib/providers";

export const meta: MetaFunction = () => [
  { title: "Telemetry | Sheffield Downhill Racing" },
  {
    name: "description",
    content: "Suspension telemetry and run analysis for Sheffield Downhill Racing.",
  },
  { name: "theme-color", content: "#0e0f11" },
];

export const links: LinksFunction = () => [
  { rel: "stylesheet", href: stylesheet },
  { rel: "icon", type: "image/png", href: "/logo.png" },
  { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
];

export default function App() {
  return (
    <html lang="en-GB" className="light">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body className="min-h-screen bg-page-background-primary font-sans antialiased">
        <Providers>
          <Outlet />
        </Providers>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}
