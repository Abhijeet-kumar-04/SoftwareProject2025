import { useState } from 'react';
import { Clock, CheckCircle, Circle, AlertCircle, Home } from 'lucide-react';
import { CodeEditor } from './CodeEditor';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';

interface Question {
  id: number;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  description: string;
  examples: { input: string; output: string; explanation?: string }[];
  constraints: string[];
  testCases: { input: string; output: string; hidden?: boolean }[];
}

const sampleQuestions: Question[] = [
  {
    id: 1,
    title: 'Two Sum',
    difficulty: 'Easy',
    description: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. You may assume that each input would have exactly one solution, and you may not use the same element twice.',
    examples: [
      {
        input: 'nums = [2,7,11,15], target = 9',
        output: '[0,1]',
        explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].'
      },
      {
        input: 'nums = [3,2,4], target = 6',
        output: '[1,2]'
      }
    ],
    constraints: [
      '2 <= nums.length <= 10^4',
      '-10^9 <= nums[i] <= 10^9',
      '-10^9 <= target <= 10^9',
      'Only one valid answer exists.'
    ],
    testCases: [
      { input: '[2,7,11,15], 9', output: '[0,1]' },
      { input: '[3,2,4], 6', output: '[1,2]' },
      { input: '[3,3], 6', output: '[0,1]', hidden: true }
    ]
  },
  {
    id: 2,
    title: 'Reverse String',
    difficulty: 'Easy',
    description: 'Write a function that reverses a string. The input string is given as an array of characters s. You must do this by modifying the input array in-place with O(1) extra memory.',
    examples: [
      {
        input: 's = ["h","e","l","l","o"]',
        output: '["o","l","l","e","h"]'
      },
      {
        input: 's = ["H","a","n","n","a","h"]',
        output: '["h","a","n","n","a","H"]'
      }
    ],
    constraints: [
      '1 <= s.length <= 10^5',
      's[i] is a printable ascii character.'
    ],
    testCases: [
      { input: '["h","e","l","l","o"]', output: '["o","l","l","e","h"]' },
      { input: '["H","a","n","n","a","h"]', output: '["h","a","n","n","a","H"]' },
      { input: '["A"]', output: '["A"]', hidden: true }
    ]
  },
  {
    id: 3,
    title: 'Binary Search',
    difficulty: 'Medium',
    description: 'Given an array of integers nums which is sorted in ascending order, and an integer target, write a function to search target in nums. If target exists, then return its index. Otherwise, return -1. You must write an algorithm with O(log n) runtime complexity.',
    examples: [
      {
        input: 'nums = [-1,0,3,5,9,12], target = 9',
        output: '4',
        explanation: '9 exists in nums and its index is 4'
      },
      {
        input: 'nums = [-1,0,3,5,9,12], target = 2',
        output: '-1',
        explanation: '2 does not exist in nums so return -1'
      }
    ],
    constraints: [
      '1 <= nums.length <= 10^4',
      '-10^4 < nums[i], target < 10^4',
      'All the integers in nums are unique.',
      'nums is sorted in ascending order.'
    ],
    testCases: [
      { input: '[-1,0,3,5,9,12], 9', output: '4' },
      { input: '[-1,0,3,5,9,12], 2', output: '-1' },
      { input: '[5], 5', output: '0', hidden: true }
    ]
  },
  {
    id: 4,
    title: 'Longest Palindromic Substring',
    difficulty: 'Medium',
    description: 'Given a string s, return the longest palindromic substring in s. A string is palindromic if it reads the same forward and backward.',
    examples: [
      {
        input: 's = "babad"',
        output: '"bab"',
        explanation: '"aba" is also a valid answer.'
      },
      {
        input: 's = "cbbd"',
        output: '"bb"'
      }
    ],
    constraints: [
      '1 <= s.length <= 1000',
      's consist of only digits and English letters.'
    ],
    testCases: [
      { input: '"babad"', output: '"bab"' },
      { input: '"cbbd"', output: '"bb"' },
      { input: '"a"', output: '"a"', hidden: true }
    ]
  },
  {
    id: 5,
    title: 'Merge K Sorted Lists',
    difficulty: 'Hard',
    description: 'You are given an array of k linked-lists lists, each linked-list is sorted in ascending order. Merge all the linked-lists into one sorted linked-list and return it.',
    examples: [
      {
        input: 'lists = [[1,4,5],[1,3,4],[2,6]]',
        output: '[1,1,2,3,4,4,5,6]',
        explanation: 'The linked-lists are: [1->4->5, 1->3->4, 2->6]. Merging them into one sorted list: 1->1->2->3->4->4->5->6'
      }
    ],
    constraints: [
      'k == lists.length',
      '0 <= k <= 10^4',
      '0 <= lists[i].length <= 500',
      '-10^4 <= lists[i][j] <= 10^4'
    ],
    testCases: [
      { input: '[[1,4,5],[1,3,4],[2,6]]', output: '[1,1,2,3,4,4,5,6]' },
      { input: '[]', output: '[]', hidden: true },
      { input: '[[]]', output: '[]', hidden: true }
    ]
  }
];

interface AssessmentPlatformProps {
  onClose: () => void;
}

export function AssessmentPlatform({ onClose }: AssessmentPlatformProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [attempted, setAttempted] = useState<Set<number>>(new Set());
  const [solved, setSolved] = useState<Set<number>>(new Set());
  const [testResults, setTestResults] = useState<{ passed: boolean; message: string }[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(7200); // 2 hours in seconds

  const question = sampleQuestions[currentQuestion];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleRun = (code: string, language: string) => {
    // Simulate test case execution
    const visibleTests = question.testCases.filter(tc => !tc.hidden);
    const results = visibleTests.map((tc, index) => ({
      passed: Math.random() > 0.3, // Simulate random pass/fail
      message: `Test Case ${index + 1}: ${Math.random() > 0.3 ? 'Passed' : 'Failed'}`
    }));
    setTestResults(results);
    setShowResults(true);
    setAttempted(prev => new Set(prev).add(question.id));
  };

  const handleSubmit = (code: string, language: string) => {
    // Simulate submission
    const allTests = question.testCases.map((tc, index) => ({
      passed: Math.random() > 0.2, // Simulate random pass/fail
      message: `Test Case ${index + 1}: ${Math.random() > 0.2 ? 'Passed ✓' : 'Failed ✗'}`
    }));
    setTestResults(allTests);
    setShowResults(true);
    
    const allPassed = allTests.every(t => t.passed);
    if (allPassed) {
      setSolved(prev => new Set(prev).add(question.id));
    }
    setAttempted(prev => new Set(prev).add(question.id));
  };

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      {/* Header */}
      <div className="bg-white border-b sticky top-16 z-40">
        <div className="max-w-full px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm" onClick={onClose} className="gap-2">
                <Home className="w-4 h-4" />
                Back to Home
              </Button>
              <h1 className="text-xl">Hackathon 2026 - Online Assessment</h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-lg">
                <Clock className="w-5 h-5 text-blue-600" />
                <span className="text-blue-900">{formatTime(timeRemaining)}</span>
              </div>
              <Badge variant="outline">
                {solved.size}/{sampleQuestions.length} Solved
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="flex h-[calc(100vh-8rem)]">
        {/* Sidebar - Question List */}
        <div className="w-64 bg-white border-r overflow-y-auto">
          <div className="p-4">
            <h3 className="text-sm text-gray-500 mb-3">Questions</h3>
            <div className="space-y-2">
              {sampleQuestions.map((q, index) => (
                <button
                  key={q.id}
                  onClick={() => setCurrentQuestion(index)}
                  className={`w-full text-left p-3 rounded-lg border transition ${
                    currentQuestion === index
                      ? 'bg-blue-50 border-blue-300'
                      : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm">{q.id}. {q.title}</span>
                    {solved.has(q.id) ? (
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    ) : attempted.has(q.id) ? (
                      <AlertCircle className="w-4 h-4 text-yellow-600" />
                    ) : (
                      <Circle className="w-4 h-4 text-gray-300" />
                    )}
                  </div>
                  <Badge className={`text-xs ${getDifficultyColor(q.difficulty)}`}>
                    {q.difficulty}
                  </Badge>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex">
          {/* Problem Description */}
          <div className="flex-1 overflow-y-auto bg-white p-6">
            <div className="max-w-4xl">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl text-gray-900">{question.id}. {question.title}</h2>
                <Badge className={getDifficultyColor(question.difficulty)}>
                  {question.difficulty}
                </Badge>
              </div>

              <div className="prose max-w-none">
                <div className="mb-6">
                  <h3 className="text-lg text-gray-900 mb-2">Description</h3>
                  <p className="text-gray-700">{question.description}</p>
                </div>

                <div className="mb-6">
                  <h3 className="text-lg text-gray-900 mb-3">Examples</h3>
                  {question.examples.map((example, index) => (
                    <div key={index} className="mb-4 bg-gray-50 p-4 rounded-lg">
                      <p className="mb-2">
                        <strong>Input:</strong> <code className="bg-gray-200 px-2 py-1 rounded">{example.input}</code>
                      </p>
                      <p className="mb-2">
                        <strong>Output:</strong> <code className="bg-gray-200 px-2 py-1 rounded">{example.output}</code>
                      </p>
                      {example.explanation && (
                        <p className="text-gray-600 text-sm">
                          <strong>Explanation:</strong> {example.explanation}
                        </p>
                      )}
                    </div>
                  ))}
                </div>

                <div>
                  <h3 className="text-lg text-gray-900 mb-2">Constraints</h3>
                  <ul className="list-disc list-inside space-y-1 text-gray-700">
                    {question.constraints.map((constraint, index) => (
                      <li key={index}>{constraint}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Code Editor & Results */}
          <div className="w-1/2 flex flex-col border-l">
            <Tabs defaultValue="code" className="flex-1 flex flex-col">
              <TabsList className="w-full justify-start rounded-none border-b bg-gray-50">
                <TabsTrigger value="code">Code</TabsTrigger>
                <TabsTrigger value="results">Test Results</TabsTrigger>
              </TabsList>
              
              <TabsContent value="code" className="flex-1 m-0">
                <CodeEditor onRun={handleRun} onSubmit={handleSubmit} />
              </TabsContent>
              
              <TabsContent value="results" className="flex-1 m-0 overflow-y-auto p-4">
                {showResults ? (
                  <div className="space-y-3">
                    {testResults.map((result, index) => (
                      <Alert key={index} className={result.passed ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}>
                        <AlertDescription className="flex items-center justify-between">
                          <span>{result.message}</span>
                          {result.passed ? (
                            <CheckCircle className="w-5 h-5 text-green-600" />
                          ) : (
                            <AlertCircle className="w-5 h-5 text-red-600" />
                          )}
                        </AlertDescription>
                      </Alert>
                    ))}
                    {testResults.every(r => r.passed) && (
                      <Alert className="border-green-200 bg-green-50">
                        <AlertDescription className="text-green-800">
                          🎉 All test cases passed! Your solution is correct.
                        </AlertDescription>
                      </Alert>
                    )}
                  </div>
                ) : (
                  <div className="text-center text-gray-500 py-12">
                    <p>Run your code to see test results here</p>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}
