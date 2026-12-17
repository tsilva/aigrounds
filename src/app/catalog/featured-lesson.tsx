import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { transformerForwardPass } from "@/lib/experimental-lessons";

const href = "/experimental/" + transformerForwardPass.slug;
const choices = ["purr", "bark", "fly"];

export function FeaturedLesson() {
  const [trying, setTrying] = useState(false);
  const [guess, setGuess] = useState("");
  const message =
    guess === "purr"
      ? "The next word in the example is “purr”."
      : guess
        ? "Try again. What sound does a cat make?"
        : "Which word fits the sentence?";

  return (
    <section className="catalog-panel catalog-feature" aria-labelledby="featured-title">
      <div className="catalog-board">
        <Image
          className="catalog-board-art"
          src="/lesson-assets/chalkboard.896320c7c4e30275.webp"
          width={2172}
          height={724}
          alt=""
          loading="eager"
          unoptimized
        />
        <div className="catalog-stage">
          <p className="catalog-chalk">Predict the next word</p>
          <div className="catalog-phrase">
            The cat likes <u>to</u>{" "}
            <button
              type="button"
              aria-label={guess ? "Hide next word" : "Reveal next word"}
              onClick={() => setGuess(guess ? "" : "purr")}
            >
              {guess || "?"}
            </button>
          </div>
          <p className="catalog-prompt" aria-live="polite">
            {trying || guess ? (
              message
            ) : (
              <>
                3 sentences <span>·</span> 1 block <span>·</span> 2 heads
              </>
            )}
          </p>
          {trying && (
            <div className="catalog-quiz" role="group" aria-label="Choose the next word">
              {choices.map((word) => (
                <button
                  key={word}
                  type="button"
                  autoFocus={word === choices[0]}
                  aria-pressed={guess === word}
                  onClick={() => setGuess(word)}
                >
                  {word}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className="catalog-foot">
        <div>
          <p>Featured experiment</p>
          <h2 id="featured-title">
            <Link prefetch={false} href={href}>
              {transformerForwardPass.title}
            </Link>
          </h2>
        </div>
        {trying ? (
          <Link className="catalog-action" prefetch={false} href={href}>
            Open lesson <ArrowRightIcon width={20} />
          </Link>
        ) : (
          <button
            type="button"
            className="catalog-action"
            onClick={() => {
              setTrying(true);
              setGuess("");
            }}
          >
            Try it <ArrowRightIcon width={22} />
          </button>
        )}
      </div>
    </section>
  );
}
