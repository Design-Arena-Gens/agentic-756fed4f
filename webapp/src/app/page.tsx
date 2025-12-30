"use client";

import { useMemo, useState } from "react";
import { buildSceneBlueprint, type SceneBlueprint } from "@/lib/scenePlanner";

const DEFAULT_SCENE =
  "Riya runs through the crowded Jaipur bazaar at dusk, clutching the stolen ledger. " +
  "Behind her, Inspector Arjun pushes through the stalls while fireworks crackle overhead. " +
  "She ducks into a lantern-lit textile shop, hides behind hanging fabrics, and listens as Arjun questions the shopkeeper.";

const MIN_PARTS = 2;
const MAX_PARTS = 4;

function BlueprintView({ blueprint }: { blueprint: SceneBlueprint }) {
  return (
    <div className="mt-10 space-y-10">
      <section className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-indigo-500">
            Scene Identity
          </h2>
          <h3 className="text-3xl font-semibold text-zinc-950">{blueprint.sceneLabel}</h3>
          <p className="text-lg text-zinc-600">Hook: {blueprint.sceneHook}</p>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-zinc-500">
              Anchor Context
            </h4>
            <ul className="mt-2 flex flex-wrap gap-2">
              {blueprint.anchorElements.map((item) => (
                <li
                  key={item}
                  className="rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-600"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {blueprint.parts.map((part) => (
        <section
          key={part.index}
          className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm"
        >
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-2xl font-semibold text-zinc-900">
                {part.title}: {part.focus}
              </h3>
              <span className="rounded-full bg-amber-100 px-4 py-1 text-sm font-semibold text-amber-700">
                Guiding question: {part.guidingQuestion}
              </span>
            </div>
            <p className="text-base text-zinc-600">{part.summary}</p>

            <div className="mt-4 flex flex-wrap gap-2">
              {part.anchorContext.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-indigo-200 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-indigo-400"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {part.shots.map((shot) => (
                <article
                  key={shot.step}
                  className="flex flex-col gap-3 rounded-2xl border border-zinc-100 bg-zinc-50/80 p-5"
                >
                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-semibold uppercase tracking-wide text-indigo-500">
                      {shot.step}
                    </span>
                    <span className="text-lg font-semibold text-zinc-900">
                      {shot.shotType}
                    </span>
                    <span className="text-sm font-medium text-zinc-500">
                      Camera: {shot.camera}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-zinc-600">{shot.notes}</p>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                      Prompt template
                    </h4>
                    <p className="mt-1 rounded-xl bg-white p-3 text-sm font-medium text-zinc-700 shadow-inner">
                      {shot.prompt}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}

export default function Home() {
  const [sceneText, setSceneText] = useState(DEFAULT_SCENE);
  const [partCount, setPartCount] = useState(3);

  const blueprint = useMemo(() => buildSceneBlueprint(sceneText, partCount), [sceneText, partCount]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 pb-24">
      <div className="mx-auto max-w-5xl px-4 pt-16 text-white sm:px-6 lg:px-8">
        <header className="rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-indigo-300">
                AI Shot Architect
              </span>
              <h1 className="text-3xl font-semibold sm:text-4xl">
                Break a long scene into shot-ready beats
              </h1>
              <p className="max-w-3xl text-base text-indigo-100">
                Paste your full scene description. We will chunk it into 2-4 beat-sized parts, keep
                the context sticky, and lay out a repeatable shot-generation process you can feed into
                your AI video workflow.
              </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
              <label className="flex flex-col gap-3 text-sm text-indigo-100">
                <span className="text-xs font-semibold uppercase tracking-widest text-indigo-300">
                  Scene Description
                </span>
                <textarea
                  value={sceneText}
                  onChange={(event) => setSceneText(event.target.value)}
                  rows={8}
                  className="min-h-[160px] w-full rounded-2xl border border-white/10 bg-slate-950/70 p-4 text-base text-indigo-100 shadow-inner focus:border-indigo-400 focus:outline-none"
                  placeholder="Describe the full scene you want to cover"
                />
              </label>

              <div className="flex flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-slate-950/70 p-6">
                <div className="flex flex-col gap-3">
                  <span className="text-xs font-semibold uppercase tracking-widest text-indigo-300">
                    Parts
                  </span>
                  <input
                    type="range"
                    min={MIN_PARTS}
                    max={MAX_PARTS}
                    step={1}
                    value={partCount}
                    onChange={(event) => setPartCount(Number(event.target.value))}
                    className="accent-indigo-400"
                  />
                  <div className="flex items-baseline justify-between text-sm text-indigo-100">
                    <span>{partCount} beat{partCount > 1 ? "s" : ""}</span>
                    <span>
                      {MIN_PARTS} &ndash; {MAX_PARTS}
                    </span>
                  </div>
                </div>
                <div className="space-y-3 text-xs text-indigo-200">
                  <h3 className="text-sm font-semibold uppercase tracking-[0.35em] text-indigo-300">
                    How to use
                  </h3>
                  <p>
                    1. Lock the part count you can comfortably cover in one AI batch.
                  </p>
                  <p>
                    2. Take each prompt template into your video model and iterate per step.
                  </p>
                  <p>
                    3. Keep the anchor context tokens identical across shots to avoid drift.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-4 rounded-2xl border border-white/10 bg-slate-950/60 p-6 text-sm text-indigo-100 sm:grid-cols-3">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.35em] text-indigo-300">
                  Scene (Sequence)
                </h3>
                <p className="mt-2 text-sm">
                  The full narrative moment spanning multiple beats. Use the scene label above when
                  you talk about this chunk in your project tracker.
                </p>
              </div>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.35em] text-indigo-300">
                  Part (Beat)
                </h3>
                <p className="mt-2 text-sm">
                  Each beat focuses on a single objective shift. Generate shots per beat so AI keeps
                  the right context tokens in memory.
                </p>
              </div>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.35em] text-indigo-300">
                  Shots Stack
                </h3>
                <p className="mt-2 text-sm">
                  Follow the four shot steps below for each beat: establish, action, detail,
                  reaction. Repeat the anchor context words verbatim in every prompt.
                </p>
              </div>
            </div>
          </div>
        </header>

        <BlueprintView blueprint={blueprint} />
      </div>
    </div>
  );
}
