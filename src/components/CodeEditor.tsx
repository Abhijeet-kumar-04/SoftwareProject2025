import { useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface CodeEditorProps {
  onRun: (code: string, language: string) => void;
  onSubmit: (code: string, language: string) => void;
}

export function CodeEditor({ onRun, onSubmit }: CodeEditorProps) {
  const [code, setCode] = useState(`// Write your code here
function solution() {
    // Your solution
}

solution();`);
  const [language, setLanguage] = useState('javascript');

  const languageTemplates = {
    javascript: `// Write your code here
function solution() {
    // Your solution
}

solution();`,
    python: `# Write your code here
def solution():
    # Your solution
    pass

solution()`,
    cpp: `#include <iostream>
using namespace std;

int main() {
    // Write your code here
    
    return 0;
}`,
    java: `public class Solution {
    public static void main(String[] args) {
        // Write your code here
        
    }
}`
  };

  const handleLanguageChange = (lang: string) => {
    setLanguage(lang);
    setCode(languageTemplates[lang as keyof typeof languageTemplates]);
  };

  const handleReset = () => {
    setCode(languageTemplates[language as keyof typeof languageTemplates]);
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between p-3 bg-gray-100 border-b">
        <div className="flex items-center gap-3">
          <select
            value={language}
            onChange={(e) => handleLanguageChange(e.target.value)}
            className="px-3 py-1.5 border rounded-md text-sm bg-white"
          >
            <option value="javascript">JavaScript</option>
            <option value="python">Python</option>
            <option value="cpp">C++</option>
            <option value="java">Java</option>
          </select>
          <Button
            variant="outline"
            size="sm"
            onClick={handleReset}
            className="gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </Button>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onRun(code, language)}
            className="gap-2"
          >
            <Play className="w-4 h-4" />
            Run Code
          </Button>
          <Button
            size="sm"
            onClick={() => onSubmit(code, language)}
            className="bg-green-600 hover:bg-green-700"
          >
            Submit
          </Button>
        </div>
      </div>
      
      <textarea
        value={code}
        onChange={(e) => setCode(e.target.value)}
        className="flex-1 p-4 font-mono text-sm bg-gray-900 text-green-400 resize-none focus:outline-none"
        spellCheck={false}
      />
    </div>
  );
}
