import React, { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { getQuestions, submitSubmission } from "../services/participation.client";

type MCQ = {
  id: string;
  question: string;
  options: string[];
};

export function QuestionModal({
  open,
  round,
  onClose,
}: {
  open: boolean;
  round: string | null;
  onClose: () => void;
}) {
  const [mcqs, setMcqs] = useState<MCQ[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [codeAnswer, setCodeAnswer] = useState("");

  useEffect(() => {
    if (!open || !round) return;
    (async () => {
      try {
        const q = await getQuestions(round);
        setMcqs(q.mcqs ?? []);
      } catch (err) {
        console.error(err);
        alert("Failed to load questions");
      }
    })();
  }, [open, round]);

  if (!open || !round) return null;

  const handleSubmit = async () => {
    const payload = {
      userId: localStorage.getItem("userId") || "anonymous", // replace with auth id when available
      round,
      answers: {
        mcqs: answers,
        code: codeAnswer,
      },
      submittedAt: new Date().toISOString(),
    };

    try {
      await submitSubmission(payload);
      alert("Submission saved");
      onClose();
    } catch (err) {
      console.error(err);
      alert("Failed to submit");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-3xl bg-white rounded-xl shadow-lg p-6 overflow-auto max-h-[90vh]">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold">Participate - {round}</h3>
          <button onClick={onClose} className="text-gray-500">Close</button>
        </div>

        <section>
          <h4 className="font-medium mb-2">MCQs (Basic)</h4>
          <div className="space-y-4">
            {mcqs.map((m) => (
              <div key={m.id} className="p-3 border rounded">
                <p className="mb-2 text-gray-800">{m.question}</p>
                <div className="space-y-1">
                  {m.options.map((opt) => (
                    <label key={opt} className="flex items-center gap-2">
                      <input
                        type="radio"
                        name={m.id}
                        value={opt}
                        checked={answers[m.id] === opt}
                        onChange={() =>
                          setAnswers((s) => ({ ...s, [m.id]: opt }))
                        }
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h4 className="font-medium mb-2">Coding Question (Basic)</h4>
          <textarea
            className="w-full p-3 border rounded h-40 font-mono text-sm"
            value={codeAnswer}
            onChange={(e) => setCodeAnswer(e.target.value)}
            placeholder="Write your code or approach here..."
          />
        </section>

        <div className="mt-6 flex justify-end gap-3">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={handleSubmit}>Submit</Button>
        </div>
      </div>
    </div>
  );
}