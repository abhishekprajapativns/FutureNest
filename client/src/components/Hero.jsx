import { useState } from "react";
import { useNavigate } from "react-router-dom";

// The three stages. The id is used in the quiz link.
const stages = [
  { id: "10", label: "After 10th" },
  { id: "12", label: "After 12th" },
  { id: "graduation", label: "After Graduation" },
];

// Example items shown in the roadmap card
const roadmapExample = [
  "Interest: Technology",
  "Stream: Science (PCM)",
  "Exam: JEE / CUET",
  "College: Top engineering colleges",
  "Career: Software Engineer",
];

function Hero() {
  // Which stage the student picked (null = nothing yet)
  const [selected, setSelected] = useState(null);
  const navigate = useNavigate();

  return (
    <section className="bg-slate-50">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-12 md:grid-cols-2 md:px-12 md:py-20">
        {/* Left side: text and stage buttons */}
        <div>
          <span className="inline-block rounded-full bg-blue-100 px-4 py-1 text-sm text-slate-700">
            Free career guidance for students
          </span>

          <h1 className="font-heading mt-5 text-4xl font-bold leading-tight text-slate-900 md:text-5xl">
            Not sure what to do next? Find a career that{" "}
            <span className="text-blue-600 underline decoration-teal-400 decoration-4 underline-offset-8">
              fits you.
            </span>
          </h1>

          <p className="mt-5 text-lg text-gray-600">
            Get a clear path of courses, exams and careers based on your stage,
            interests and strengths.
          </p>

          <p className="mt-8 text-sm font-bold text-slate-900">
            Select your education stage
          </p>

          <div className="mt-3 flex flex-wrap gap-3">
            {stages.map((stage) => (
              <button
                key={stage.id}
                onClick={() => setSelected(stage.id)}
                className={`rounded-xl border-2 px-5 py-2 font-medium ${
                  selected === stage.id
                    ? "border-blue-700 bg-blue-600 text-white"
                    : "border-blue-200 bg-white text-blue-700"
                }`}
              >
                {stage.label}
              </button>
            ))}
          </div>

          {/* Disabled until a stage is chosen */}
          <button
            disabled={!selected}
            onClick={() => navigate(`/quiz/${selected}`)}
            className="mt-5 rounded-xl bg-teal-900 px-7 py-3 font-bold text-white disabled:cursor-not-allowed disabled:bg-gray-300"
          >
            Explore Careers
          </button>
        </div>

        {/* Right side: example roadmap card */}
        <div className="rounded-3xl bg-teal-50 p-6 md:p-8">
          <div className="rounded-2xl bg-white p-6 shadow">
            <h2 className="font-heading text-lg font-bold text-slate-900">
              Your Personalized Roadmap
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Example: After 12th, interested in technology
            </p>

            <ul className="mt-4 grid gap-3">
              {roadmapExample.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="h-3 w-3 shrink-0 rounded-full bg-blue-600"></span>
                  <span className="flex-1 rounded-lg bg-slate-100 px-4 py-2 text-sm">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
