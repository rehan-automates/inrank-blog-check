import type { Metadata } from "next";
import { asset } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Harbor Lane Coffee",
  description: "Learn about Harbor Lane Coffee and the topics covered on this site.",
  alternates: { canonical: "https://rehan-automates.github.io/inrank-blog-check/about/" },
};

export default function About() {
  return (
    <article>
      <h1>About Harbor Lane Coffee</h1>
      <p>
        We started roasting in a converted boat shed in 2019 with a five kilo drum roaster and a lot of patience.
        Today we roast twice a week and sell to a handful of cafes along the waterfront, plus anyone who orders online.
      </p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset("/assets/blog/roastery.png")} width={640} height={360} alt="Roastery" />
      <p>
        Every bag carries its roast date. We would rather sell you less coffee that is fresh than more coffee that is
        stale, so we roast to order and ship within two days.
      </p>
    </article>
  );
}
