import React, { useState } from 'react';
import type { UserCategory } from '../types';

interface SurveyProps {
  onComplete: (category: UserCategory) => void;
  onSkip: () => void;
}

// Questions based on PHQ-9 & GAD-7 principles for a broader check-in
const questions = [
  // Depression Subscale
  { text: "Over the last 2 weeks, how often have you felt little interest or pleasure in doing things?", scores: [0, 1, 2, 3] },
  { text: "How often have you been bothered by feeling down, depressed, or hopeless?", scores: [0, 1, 2, 3] },
  { text: "How often have you had trouble falling or staying asleep, or sleeping too much?", scores: [0, 1, 2, 3] },
  { text: "How often have you felt tired or had little energy?", scores: [0, 1, 2, 3] },
  { text: "How often have you had a poor appetite or been overeating?", scores: [0, 1, 2, 3] },
  // Anxiety Subscale
  { text: "Over the last 2 weeks, how often have you felt nervous, anxious, or on edge?", scores: [0, 1, 2, 3] },
  { text: "How often have you been unable to stop or control worrying?", scores: [0, 1, 2, 3] },
  { text: "How often have you worried too much about different things?", scores: [0, 1, 2, 3] },
  { text: "How often have you had trouble relaxing?", scores: [0, 1, 2, 3] },
  { text: "How often have you become easily annoyed or irritable?", scores: [0, 1, 2, 3] },
];

const options = ["Not at all", "Several days", "More than half the days", "Nearly every day"];


const SurveyPage: React.FC<SurveyProps> = ({ onComplete, onSkip }) => {
  const [answers, setAnswers] = useState<number[]>(Array(questions.length).fill(-1));
  
  const handleAnswer = (questionIndex: number, scoreIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[questionIndex] = questions[questionIndex].scores[scoreIndex];
    setAnswers(newAnswers);
  };

  const handleSubmit = () => {
    const totalScore = answers.reduce((sum, score) => sum + (score > -1 ? score : 0), 0);
    let category: UserCategory = 'normal';
    // New thresholds for 10 questions (max score 30)
    if (totalScore >= 20) {
      category = 'high_support';
    } else if (totalScore >= 10) {
      category = 'moderate';
    }
    onComplete(category);
  };
  
  const isComplete = answers.every(answer => answer !== -1);

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white p-8 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">Wellness Check-in</h1>
        <p className="text-slate-600 mb-8">This brief, confidential check-in helps us personalize your experience. Your well-being is our priority.</p>

        <div className="space-y-6">
          {questions.map((q, qIndex) => (
            <div key={qIndex} className="bg-slate-50 p-4 rounded-lg border border-slate-200">
              <p className="font-semibold text-lg mb-4 text-slate-800">{qIndex + 1}. {q.text}</p>
              <div className="flex flex-wrap gap-3">
                {options.map((option, oIndex) => (
                  <button
                    key={oIndex}
                    onClick={() => handleAnswer(qIndex, oIndex)}
                    className={`px-4 py-2 rounded-lg border-2 transition-colors ${
                      answers[qIndex] === q.scores[oIndex]
                        ? 'bg-blue-600 border-blue-600 text-white'
                        : 'bg-white border-slate-300 hover:border-blue-400 text-slate-700'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
           <button
            onClick={onSkip}
            className="text-slate-600 font-bold py-3 px-10 rounded-lg hover:bg-slate-200 transition-colors"
          >
            Skip for now
          </button>
          <button
            onClick={handleSubmit}
            disabled={!isComplete}
            className="bg-blue-600 text-white font-bold py-3 px-10 rounded-lg hover:bg-blue-700 disabled:bg-slate-400 disabled:cursor-not-allowed transition-colors"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
};

export default SurveyPage;