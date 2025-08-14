import type { Metadata } from "next";
import "./globals.css";
import { ReactNode } from "react";
import { Provider } from "./provider";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "TSender",
};

export default function RootLayout(props: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Provider>
          <Header />
          {props.children}
        </Provider>
      </body>
    </html>
  );
}
