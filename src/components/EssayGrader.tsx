import React, { useState } from 'react';
import { FileText, Send, RefreshCw } from 'lucide-react';
import { gradeEssay } from '../services/groqService';
import { GradingResult } from '../types';
import { ProgressBar } from './ProgressBar';
import { LoadingSpinner } from './LoadingSpinner';

export function EssayGrader() {
  const [essay, setEssay] = useState('');
  const [gradingResult, setGradingResult] = useState<GradingResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!essay.trim()) {
      setError('Please enter an essay to grade');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await gradeEssay(essay);
      setGradingResult(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while grading the essay');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setEssay('');
    setGradingResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <FileText className="h-8 w-8 text-blue-600 mr-2" />
            <h1 className="text-3xl font-bold text-gray-900">College Essay Grader</h1>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Get comprehensive feedback on your college admissions essay with detailed scoring and improvement suggestions.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Essay Input Panel */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Your Essay</h2>
              <p className="text-gray-600">Paste your college admissions essay below to receive detailed feedback and scoring.</p>
            </div>
            
            <div className="p-6">
              <textarea
                value={essay}
                onChange={(e) => setEssay(e.target.value)}
                placeholder="Some students have a background, identity, interest, or talent that is so meaningful they believe their application would be incomplete without it. If this sounds like you, then please share your story. (650 words)

Darting into our kitchen was like stepping onto a live game show set, where each ingredient was a contestant waiting for its turn in the spotlight..."
                className="w-full h-96 p-4 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                disabled={loading}
              />
              
              <div className="flex items-center justify-between mt-4">
                <span className="text-sm text-gray-500">
                  {essay.trim().split(/\s+/).filter(word => word.length > 0).length} words
                </span>
                <div className="flex space-x-3">
                  <button
                    onClick={handleReset}
                    disabled={loading || !essay.trim()}
                    className="flex items-center px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Clear
                  </button>
                  <button
                    onClick={handleSubmit}
                    disabled={loading || !essay.trim()}
                    className="flex items-center px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <Send className="h-4 w-4 mr-2" />
                    Grade Essay
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Feedback Panel */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">Essay Feedback</h2>
              <RefreshCw className="h-5 w-5 text-gray-400" />
            </div>

            <div className="p-6">
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                  <p className="text-red-800">{error}</p>
                </div>
              )}

              {loading && <LoadingSpinner />}

              {gradingResult && !loading && (
                <div className="space-y-6">
                  {/* Overall Score */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-lg font-semibold text-gray-900">Overall:</span>
                      <span className="text-2xl font-bold text-gray-900">{Math.round(gradingResult.overall * 10)}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
                      <div
                        className="h-3 rounded-full bg-yellow-400 transition-all duration-700"
                        style={{ width: `${(gradingResult.overall / 10) * 100}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Individual Metrics */}
                  <div className="space-y-1">
                    <ProgressBar label="uniqueness" value={gradingResult.uniqueness} />
                    <ProgressBar label="hook" value={gradingResult.hook} />
                    <ProgressBar label="voice" value={gradingResult.voice} />
                    <ProgressBar label="flow" value={gradingResult.flow} />
                    <ProgressBar label="authenticity" value={gradingResult.authenticity} />
                    <ProgressBar label="conciseness" value={gradingResult.conciseness} />
                  </div>

                  {/* Improvement Suggestion */}
                  <div className="bg-blue-50 rounded-lg p-4">
                    <h3 className="font-semibold text-gray-900 mb-2">Improvement suggestion:</h3>
                    <p className="text-gray-700 text-sm leading-relaxed">{gradingResult.improvementSuggestion}</p>
                  </div>

                  {/* Detailed Feedback */}
                  {gradingResult.detailedFeedback && (
                    <div className="space-y-4 border-t border-gray-200 pt-6">
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-2">Theme Analysis:</h3>
                        <p className="text-gray-700 text-sm">{gradingResult.detailedFeedback.themeAnalysis}</p>
                      </div>
                      
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-2">Student Impression:</h3>
                        <p className="text-gray-700 text-sm">{gradingResult.detailedFeedback.studentImpression}</p>
                      </div>

                      <div>
                        <h3 className="font-semibold text-gray-900 mb-2">Admissions Strength:</h3>
                        <p className="text-gray-700 text-sm">{gradingResult.detailedFeedback.admissionsStrength}</p>
                      </div>

                      {gradingResult.detailedFeedback.questions && gradingResult.detailedFeedback.questions.length > 0 && (
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-2">Questions for Reflection:</h3>
                          <ul className="space-y-1">
                            {gradingResult.detailedFeedback.questions.map((question, index) => (
                              <li key={index} className="text-gray-700 text-sm">• {question}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {!gradingResult && !loading && !error && (
                <div className="text-center py-12">
                  <FileText className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">Submit your essay to see detailed feedback and scoring</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}