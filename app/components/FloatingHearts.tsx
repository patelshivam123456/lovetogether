"use client";

import { Heart } from "lucide-react";

const hearts = [
  { left: "4%", delay: "0s", duration: "14s", size: 14 },
  { left: "12%", delay: "4s", duration: "18s", size: 20 },
  { left: "21%", delay: "8s", duration: "16s", size: 12 },
  { left: "33%", delay: "2s", duration: "20s", size: 18 },
  { left: "46%", delay: "10s", duration: "17s", size: 14 },
  { left: "58%", delay: "5s", duration: "19s", size: 22 },
  { left: "69%", delay: "12s", duration: "15s", size: 13 },
  { left: "78%", delay: "7s", duration: "21s", size: 19 },
  { left: "87%", delay: "1s", duration: "16s", size: 15 },
  { left: "94%", delay: "9s", duration: "18s", size: 17 },
];

export function FloatingHearts() {
  return (
    <div className="floating-hearts" aria-hidden="true">
      {hearts.map((heart, index) => (
        <Heart
          key={index}
          className="floating-heart"
          fill="currentColor"
          style={{
            left: heart.left,
            animationDelay: heart.delay,
            animationDuration: heart.duration,
            width: heart.size,
            height: heart.size,
          }}
        />
      ))}
    </div>
  );
}
