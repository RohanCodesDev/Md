import "@/styles/globals.css";
import { Merriweather } from "next/font/google";

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-sober",
});

export default function App({ Component, pageProps }) {
  return (
    <div className={merriweather.variable}>
      <Component {...pageProps} />
    </div>
  );
}
