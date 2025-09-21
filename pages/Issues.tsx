import React, { useState, useEffect } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import type { MentalIssue } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

interface IssuesPageProps {
  onReset: () => void;
}

const commonIssues = [
  "Anxiety Disorders", "Depression", "Stress Management", "Burnout", "Grief and Loss", 
  "Sleep Disorders", "Eating Disorders", "ADHD", "Bipolar Disorder", "OCD", 
  "PTSD", "Self-Esteem Issues", "Social Anxiety", "Phobias", "Addiction",
  "Body Dysmorphic Disorder", "Panic Attacks", "Relationship Problems", "Academic Pressure", "Loneliness"
];

const youtubeChannels = [
    { name: "HealthyGamerGG", url: "https://www.youtube.com/@HealthyGamerGG" },
    { name: "Psych2Go", url: "https://www.youtube.com/@Psych2go" },
    { name: "Kati Morton", url: "https://www.youtube.com/@katimorton" },
    { name: "The School of Life", url: "https://www.youtube.com/@theschooloflifetv" }
];

const LoadingSpinner = () => (
    <div className="flex justify-center items-center p-8">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>
);

const IssuesPage: React.FC<IssuesPageProps> = ({ onReset }) => {
  const [selectedIssue, setSelectedIssue] = useState<MentalIssue | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedIssue || selectedIssue.content) return;

    const fetchIssueContent = async () => {
      setIsLoading(true);
      setError(null);

      try {
        if (!process.env.API_KEY) {
            throw new Error("API_KEY environment variable not set.");
        }
        
        const prompt = `For the mental wellness topic "${selectedIssue.title}", provide a supportive overview for a young adult audience. Structure the response as a JSON object with three keys: "symptoms" (an array of common signs), "selfManagement" (an array of actionable coping strategies), and "whenToSeeDoctor" (a short paragraph on when to seek professional help).`;

        const response = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: prompt,
          config: {
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                symptoms: { type: Type.ARRAY, items: { type: Type.STRING } },
                selfManagement: { type: Type.ARRAY, items: { type: Type.STRING } },
                whenToSeeDoctor: { type: Type.STRING },
              },
            },
          },
        });

        const text = response.text;
        if (text) {
          const parsedContent = JSON.parse(text);
          setSelectedIssue(prev => prev ? { ...prev, content: parsedContent } : null);
        } else {
            throw new Error("Failed to generate content. The response was empty.");
        }
      } catch (err: any) {
        console.error("Error fetching from Gemini API:", err);
        setError(`Sorry, we couldn't fetch information about ${selectedIssue.title}. Please try again later.`);
      } finally {
        setIsLoading(false);
      }
    };

    fetchIssueContent();
  }, [selectedIssue]);

  const handleSelectIssue = (issueTitle: string) => {
    setSelectedIssue({ title: issueTitle, content: null });
  };

  const handleBackToList = () => {
    setSelectedIssue(null);
    setError(null);
  };
  
  const renderContent = (issue: MentalIssue) => {
    if (!issue.content) return null;
    return (
        <div className="space-y-6">
            <ContentSection title="Common Symptoms" items={issue.content.symptoms} />
            <ContentSection title="Self-Management Tips" items={issue.content.selfManagement} />
            <ContentSection title="When to See a Doctor" text={issue.content.whenToSeeDoctor} />
            <ContentSection title="Further Reading">
                <ul className="list-disc list-inside space-y-2 text-slate-600">
                    <li>
                        <a href={`https://en.wikipedia.org/wiki/${issue.title.replace(/ /g, '_')}`} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                            Read on Wikipedia
                        </a>
                    </li>
                    <li>
                        <a href={`https://www.google.com/search?q=articles+about+${issue.title.replace(/ /g, '+')}`} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                            Find more articles (Google Search)
                        </a>
                    </li>
                </ul>
            </ContentSection>
        </div>
    );
  };
  
  const ContentSection: React.FC<{title: string; items?: string[]; text?: string; children?: React.ReactNode}> = ({title, items, text, children}) => (
    <section>
        <h2 className="text-2xl font-bold text-slate-800 mb-3 border-b-2 border-slate-200 pb-2">{title}</h2>
        {items && (
            <ul className="list-disc list-inside space-y-2 text-slate-600">
                {items.map((item, index) => <li key={index}>{item}</li>)}
            </ul>
        )}
        {text && <p className="text-slate-600">{text}</p>}
        {children}
    </section>
  );

  return (
    <div className="container mx-auto max-w-3xl p-4 sm:p-6 md:p-8">
      <div className="bg-white p-8 rounded-2xl shadow-lg">
        {!selectedIssue ? (
          <>
            <h1 className="text-3xl font-bold text-slate-800 mb-2">Learn About Wellness</h1>
            <p className="text-slate-600 mb-8">
              Select a topic below to learn more about it, including common signs and coping strategies.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {commonIssues.map(issue => (
                <button
                  key={issue}
                  onClick={() => handleSelectIssue(issue)}
                  className="p-4 text-left bg-slate-50 border border-slate-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-colors"
                >
                  <h2 className="font-bold text-lg text-slate-800">{issue}</h2>
                </button>
              ))}
            </div>
            <section className="mt-10">
                <h2 className="text-2xl font-bold text-slate-800 mb-3 border-b-2 border-slate-200 pb-2">Recommended YouTube Channels</h2>
                <p className="text-slate-600 mb-4">Explore these channels for more insights on mental health and well-being.</p>
                 <ul className="space-y-2">
                  {youtubeChannels.map(channel => (
                    <li key={channel.name}>
                      <a 
                        href={channel.url} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="text-blue-600 hover:text-blue-800 hover:underline font-medium"
                      >
                        {channel.name} &rarr;
                      </a>
                    </li>
                  ))}
                </ul>
            </section>
          </>
        ) : (
          <div>
            <button onClick={handleBackToList} className="text-sm text-blue-600 hover:underline mb-4">
              &larr; Back to topics
            </button>
            <h1 className="text-3xl font-bold text-slate-800 mb-6">{selectedIssue.title}</h1>
            {isLoading && <LoadingSpinner />}
            {error && <div className="p-4 bg-red-100 text-red-700 border border-red-300 rounded-lg">{error}</div>}
            {selectedIssue.content && !isLoading && renderContent(selectedIssue)}
          </div>
        )}
      </div>
       <button onClick={onReset} className="mt-8 text-sm text-slate-500 hover:text-slate-800 hover:underline">
          &larr; Back to start
      </button>
    </div>
  );
};

export default IssuesPage;