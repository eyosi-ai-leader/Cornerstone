"use client";
import { useEffect, useState } from "react";
import ReviewsRail from "./ReviewsRail";
import QuoteCard from "@/components/ui/QuoteCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { founderQuote } from "@/data/about";

const KEY = "cl_reviews";

export default function ReviewsSection({ reviews }) {
  const [mine, setMine] = useState([]);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    try {
      setMine(JSON.parse(localStorage.getItem(KEY) || "[]"));
    } catch {}
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const item = {
      id: `u${Date.now()}`,
      name: String(form.get("name")).trim(),
      meta: "Student comment",
      rating: Number(form.get("rating")),
      text: String(form.get("comment")).trim(),
    };
    const next = [item, ...mine].slice(0, 20);
    setMine(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {}
    e.currentTarget.reset();
    setSent(true);
  }

  return (
    <section id="reviews" className="section bg-cream">
      <div className="wrap">
        <SectionHeading eyebrow="Comments & reviews" title="What our students say" />
        <div className="mt-6">
          <ReviewsRail reviews={[...mine, ...reviews]} />
        </div>

        <div className="mt-11 grid items-stretch gap-6 md:grid-cols-2">
          <QuoteCard quote={founderQuote} author="Mohsin Hanif · Founder" />

          <form onSubmit={handleSubmit} className="card grid gap-3.5">
            <h3 className="text-xl font-bold">Leave a comment</h3>
            <div>
              <label htmlFor="rname" className="label">Your name</label>
              <input id="rname" name="name" required className="field" />
            </div>
            <div>
              <label htmlFor="rrating" className="label">Rating</label>
              <select id="rrating" name="rating" className="field" defaultValue="5">
                <option value="5">5 stars</option>
                <option value="4">4 stars</option>
                <option value="3">3 stars</option>
                <option value="2">2 stars</option>
                <option value="1">1 star</option>
              </select>
            </div>
            <div>
              <label htmlFor="rcomment" className="label">Your comment</label>
              <textarea id="rcomment" name="comment" rows={3} required className="field" />
            </div>
            <button type="submit" className="btn btn-red">Post comment</button>
            {sent && (
              <p role="status" className="rounded-[14px] bg-tint p-3.5 font-bold text-accent">
                Thank you! Your comment was added (saved in this browser only).
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}