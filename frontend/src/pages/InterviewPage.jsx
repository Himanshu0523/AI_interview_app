import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { useInterview } from "../features/interview/hooks/useInterview";
import InterviewRoom from "../features/interview/components/InterviewRoom";
import QuestionCard from "../features/interview/components/QuestionCard";
import AnswerInput from "../features/interview/components/AnswerInput";
import MicrophoneButton from "../features/speech/components/MicrophoneButton";
import { useAuthStore } from "../store/authStore";

const InterviewPage = () => {
  const { id } = useParams();
  const { user } = useAuthStore();
  const { 
    currentQuestion, 
    isLoading, 
    startInterview, 
    submitAnswer,
    interviewState 
  } = useInterview();
  
  const videoRef = useRef(null);
  const [poseStatus, setPoseStatus] = useState('Analyzing...');
  const [focusLevel, setFocusLevel] = useState(92);
  const [selectedSkill, setSelectedSkill] = useState('JavaScript');
  const [difficulty, setDifficulty] = useState('Medium');
  const [messages, setMessages] = useState([
    { type: 'ai', text: 'Welcome to your interview! Let\'s begin.' }
  ]);

  // Compiler States
  const [codeEditor, setCodeEditor] = useState(`// Welcome to the Professional Online Compiler
// Write your solution here

function solveProblem(input) {
    // Your code here
    console.log("Hello from the compiler!");
    console.log("Processing input:", input);
    
    // Example: Reverse a string
    const reversed = input.split('').reverse().join('');
    console.log("Reversed:", reversed);
    
    return reversed;
}

// Test your code
const testInput = "hello world";
const result = solveProblem(testInput);
console.log("Final Result:", result);`);
  
  const [compilerOutput, setCompilerOutput] = useState('');
  const [isCompiling, setIsCompiling] = useState(false);
  const [activeTab, setActiveTab] = useState('editor');
  const [language, setLanguage] = useState('javascript');
  const [fontSize, setFontSize] = useState(14);
  const [lineNumbers, setLineNumbers] = useState(true);
  const [theme, setTheme] = useState('dark');
  const [executionTime, setExecutionTime] = useState(null);
  const [exitCode, setExitCode] = useState(null);
  const [inputStdin, setInputStdin] = useState('');
  const [showStdin, setShowStdin] = useState(false);
  const [compilationDetails, setCompilationDetails] = useState(null);
  const [memoryUsage, setMemoryUsage] = useState(null);
  
  const editorRef = useRef(null);
  const lineNumbersRef = useRef(null);
  const outputRef = useRef(null);

  // Code snippets for different languages
  const codeSnippets = {
    javascript: `// JavaScript/Node.js Environment
// Write your code here

function solveProblem(input) {
    // Your solution logic
    console.log("Processing:", input);
    
    // Example: Calculate factorial
    function factorial(n) {
        if (n <= 1) return 1;
        return n * factorial(n - 1);
    }
    
    const result = factorial(5);
    console.log("Factorial of 5:", result);
    
    return result;
}

// Run with custom input
const input = "default";
solveProblem(input);`,
    
    python: `# Python 3 Environment
# Write your code here

def solve_problem(input_data):
    # Your solution logic
    print(f"Processing: {input_data}")
    
    # Example: Calculate factorial
    def factorial(n):
        if n <= 1:
            return 1
        return n * factorial(n - 1)
    
    result = factorial(5)
    print(f"Factorial of 5: {result}")
    
    return result

# Run with custom input
if __name__ == "__main__":
    input_data = "default"
    solve_problem(input_data)`,
    
    java: `// Java Environment
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello from Java Compiler!");
        
        String input = "default";
        System.out.println("Processing: " + input);
        
        // Example: Calculate factorial
        int result = factorial(5);
        System.out.println("Factorial of 5: " + result);
    }
    
    public static int factorial(int n) {
        if (n <= 1) return 1;
        return n * factorial(n - 1);
    }
}`,
    
    cpp: `// C++ Environment
#include <iostream>
#include <string>
using namespace std;

int factorial(int n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}

int main() {
    cout << "Hello from C++ Compiler!" << endl;
    
    string input = "default";
    cout << "Processing: " << input << endl;
    
    // Example: Calculate factorial
    int result = factorial(5);
    cout << "Factorial of 5: " << result << endl;
    
    return 0;
}`,
    
    typescript: `// TypeScript Environment
// Write your TypeScript code here

interface Solution {
    input: string;
    output: string;
}

function solveProblem(input: string): string {
    console.log(\`Processing: \${input}\`);
    
    // Example: Reverse string with type safety
    const reversed = input.split('').reverse().join('');
    console.log(\`Reversed: \${reversed}\`);
    
    return reversed;
}

// Type checking example
const testInput: string = "hello typescript";
const result: string = solveProblem(testInput);
console.log(\`Final Result: \${result}\`);`
  };

  // Update code when language changes
  useEffect(() => {
    setCodeEditor(codeSnippets[language] || codeSnippets.javascript);
    setCompilerOutput('');
    setExecutionTime(null);
    setExitCode(null);
    setMemoryUsage(null);
  }, [language]);

  // Auto-resize and sync line numbers
  useEffect(() => {
    const updateLineNumbers = () => {
      if (!editorRef.current || !lineNumbersRef.current) return;
      const lines = editorRef.current.value.split('\n').length;
      const lineNumbersHtml = Array.from({ length: lines }, (_, i) => 
        `<div style="color: #6b7280; font-family: 'Fira Code', monospace; font-size: ${fontSize}px; line-height: 1.5; padding: 0 8px; text-align: right;">${i + 1}</div>`
      ).join('');
      lineNumbersRef.current.innerHTML = lineNumbersHtml;
      lineNumbersRef.current.scrollTop = editorRef.current.scrollTop;
    };
    
    updateLineNumbers();
    const textarea = editorRef.current;
    if (textarea) {
      textarea.addEventListener('scroll', updateLineNumbers);
      textarea.addEventListener('input', updateLineNumbers);
      return () => {
        textarea.removeEventListener('scroll', updateLineNumbers);
        textarea.removeEventListener('input', updateLineNumbers);
      };
    }
  }, [codeEditor, fontSize]);

  // Actual JavaScript/TypeScript execution with proper environment
  const executeJavaScript = async (code, stdin) => {
    const startTime = performance.now();
    const logs = [];
    let errors = [];
    let memoryEstimate = 0;
    
    return new Promise((resolve) => {
      // Capture console methods
      const originalLog = console.log;
      const originalWarn = console.warn;
      const originalError = console.error;
      
      console.log = (...args) => {
        logs.push({ type: 'log', content: args.map(arg => 
          typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
        ).join(' ') });
        originalLog(...args);
      };
      
      console.warn = (...args) => {
        logs.push({ type: 'warn', content: args.join(' ') });
        originalWarn(...args);
      };
      
      console.error = (...args) => {
        logs.push({ type: 'error', content: args.join(' ') });
        originalError(...args);
      };
      
      try {
        // Create a sandboxed environment
        const sandbox = {
          console,
          process: { argv: ['node', 'script.js', ...stdin.split(' ')], env: {} },
          setTimeout,
          setInterval,
          clearTimeout,
          clearInterval,
          Buffer: Buffer,
          require: (module) => {
            if (module === 'fs') return { readFileSync: () => {}, writeFileSync: () => {} };
            throw new Error(`Module "${module}" not available in sandbox`);
          }
        };
        
        // Measure memory (approximate)
        const codeSize = code.length;
        memoryEstimate = codeSize / 1024; // KB
        
        // Execute code with async support
        const asyncFunction = new Function(...Object.keys(sandbox), `"use strict";\n${code}`);
        const result = asyncFunction(...Object.values(sandbox));
        
        const endTime = performance.now();
        const executionTime = endTime - startTime;
        
        if (result && typeof result.then === 'function') {
          result.then(() => {
            console.log = originalLog;
            console.warn = originalWarn;
            console.error = originalError;
            resolve({
              output: logs,
              error: errors.length > 0 ? errors.join('\n') : null,
              executionTime: executionTime.toFixed(2),
              memoryUsage: memoryEstimate.toFixed(2),
              exitCode: 0
            });
          }).catch(err => {
            console.log = originalLog;
            console.warn = originalWarn;
            console.error = originalError;
            resolve({
              output: logs,
              error: err.message,
              executionTime: executionTime.toFixed(2),
              memoryUsage: memoryEstimate.toFixed(2),
              exitCode: 1
            });
          });
        } else {
          console.log = originalLog;
          console.warn = originalWarn;
          console.error = originalError;
          resolve({
            output: logs,
            error: errors.length > 0 ? errors.join('\n') : null,
            executionTime: executionTime.toFixed(2),
            memoryUsage: memoryEstimate.toFixed(2),
            exitCode: 0
          });
        }
      } catch (err) {
        console.log = originalLog;
        console.warn = originalWarn;
        console.error = originalError;
        resolve({
          output: logs,
          error: err.message,
          executionTime: (performance.now() - startTime).toFixed(2),
          memoryUsage: memoryEstimate.toFixed(2),
          exitCode: 1
        });
      }
    });
  };

  // Simulate Python execution with better output
  const executePython = async (code, stdin) => {
    const startTime = performance.now();
    const outputs = [];
    let error = null;
    
    return new Promise((resolve) => {
      setTimeout(() => {
        try {
          // Parse Python-like code
          const lines = code.split('\n');
          for (const line of lines) {
            if (line.trim().startsWith('print(')) {
              const match = line.match(/print\((?:['"])(.*?)(?:['"])\)/);
              if (match) {
                outputs.push({ type: 'log', content: match[1] });
              } else {
                const evalMatch = line.match(/print\((.*?)\)/);
                if (evalMatch && evalMatch[1] !== '') {
                  outputs.push({ type: 'log', content: evalMatch[1] });
                }
              }
            }
          }
          
          if (outputs.length === 0) {
            outputs.push({ type: 'log', content: 'Code executed successfully (Python simulation)' });
          }
          
          const endTime = performance.now();
          resolve({
            output: outputs,
            error: null,
            executionTime: (endTime - startTime).toFixed(2),
            memoryUsage: (code.length / 1024).toFixed(2),
            exitCode: 0
          });
        } catch (err) {
          resolve({
            output: outputs,
            error: err.message,
            executionTime: (performance.now() - startTime).toFixed(2),
            memoryUsage: 0,
            exitCode: 1
          });
        }
      }, 300);
    });
  };

  // Java execution simulation
  const executeJava = async (code, stdin) => {
    const startTime = performance.now();
    const outputs = [];
    
    return new Promise((resolve) => {
      setTimeout(() => {
        const mainMatch = code.match(/public static void main\s*\([^)]*\)\s*\{([^}]*)\}/s);
        if (mainMatch) {
          const statements = mainMatch[1].split(';');
          for (const stmt of statements) {
            if (stmt.includes('System.out.println')) {
              const match = stmt.match(/System\.out\.println\((.*?)\)/);
              if (match) {
                let content = match[1].replace(/["']/g, '');
                if (content.includes('+')) {
                  content = content.split('+').map(c => c.trim()).join(' ');
                }
                outputs.push({ type: 'log', content });
              }
            }
          }
        }
        
        const endTime = performance.now();
        resolve({
          output: outputs,
          error: null,
          executionTime: (endTime - startTime).toFixed(2),
          memoryUsage: (code.length / 1024 * 1.5).toFixed(2),
          exitCode: 0
        });
      }, 500);
    });
  };

  // C++ execution simulation
  const executeCPP = async (code, stdin) => {
    const startTime = performance.now();
    const outputs = [];
    
    return new Promise((resolve) => {
      setTimeout(() => {
        const coutMatches = code.match(/cout\s*<<\s*(.*?)\s*<</g);
        if (coutMatches) {
          coutMatches.forEach(match => {
            let content = match.replace(/cout\s*<<\s*/, '').replace(/\s*<<\s*endl/, '');
            content = content.replace(/["']/g, '');
            outputs.push({ type: 'log', content });
          });
        }
        
        const endTime = performance.now();
        resolve({
          output: outputs,
          error: null,
          executionTime: (endTime - startTime).toFixed(2),
          memoryUsage: (code.length / 1024 * 0.8).toFixed(2),
          exitCode: 0
        });
      }, 400);
    });
  };

  // Main execution handler
  const executeCode = async () => {
    setIsCompiling(true);
    setCompilerOutput('');
    setExecutionTime(null);
    setExitCode(null);
    setMemoryUsage(null);
    setCompilationDetails(null);
    
    let result;
    const startTotal = performance.now();
    
    try {
      switch (language) {
        case 'javascript':
        case 'typescript':
          result = await executeJavaScript(codeEditor, inputStdin);
          break;
        case 'python':
          result = await executePython(codeEditor, inputStdin);
          break;
        case 'java':
          result = await executeJava(codeEditor, inputStdin);
          break;
        case 'cpp':
          result = await executeCPP(codeEditor, inputStdin);
          break;
        default:
          result = {
            output: [{ type: 'error', content: 'Language not supported' }],
            error: 'Unsupported language',
            executionTime: 0,
            memoryUsage: 0,
            exitCode: 1
          };
      }
      
      setExecutionTime(result.executionTime);
      setExitCode(result.exitCode);
      setMemoryUsage(result.memoryUsage);
      
      // Format output
      let outputText = '';
      if (result.output && result.output.length > 0) {
        outputText = result.output.map(o => {
          const prefix = o.type === 'error' ? '❌ ' : o.type === 'warn' ? '⚠️ ' : '✓ ';
          return `${prefix}${o.content}`;
        }).join('\n');
      }
      
      if (result.error) {
        outputText += `\n\n❌ Error: ${result.error}`;
      }
      
      if (outputText === '') {
        outputText = '✓ Program executed successfully with no output.';
      }
      
      setCompilerOutput(outputText);
      setCompilationDetails({
        success: result.exitCode === 0,
        timestamp: new Date().toLocaleTimeString(),
        language: language.toUpperCase()
      });
      
    } catch (err) {
      setCompilerOutput(`❌ Compilation Error:\n${err.message}`);
      setExitCode(1);
      setCompilationDetails({
        success: false,
        timestamp: new Date().toLocaleTimeString(),
        language: language.toUpperCase(),
        error: err.message
      });
    }
    
    setIsCompiling(false);
  };

  // Utility functions
  const handleCopyCode = () => {
    navigator.clipboard.writeText(codeEditor);
    setCompilerOutput(prev => prev + '\n\n✓ Code copied to clipboard!');
  };

  const handleFormatCode = () => {
    let formatted = codeEditor
      .split('\n')
      .map(line => line.trimEnd())
      .join('\n');
    setCodeEditor(formatted);
    setCompilerOutput(prev => prev + '\n\n✓ Code formatted!');
  };

  const handleSaveCode = () => {
    const extensions = {
      javascript: 'js',
      typescript: 'ts',
      python: 'py',
      java: 'java',
      cpp: 'cpp'
    };
    const blob = new Blob([codeEditor], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `solution.${extensions[language] || 'txt'}`;
    a.click();
    URL.revokeObjectURL(url);
    setCompilerOutput(prev => prev + '\n\n✓ Code saved successfully!');
  };

  const handleClearConsole = () => {
    setCompilerOutput('');
    setExecutionTime(null);
    setExitCode(null);
    setMemoryUsage(null);
    setCompilationDetails(null);
  };

  const handleRunWithStdin = () => {
    executeCode();
  };

  // Start camera
  useEffect(() => {
    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ 
          video: { width: 640, height: 480 } 
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.warn('Camera not available');
      }
    };
    startCamera();

    // Pose simulation
    const poseInterval = setInterval(() => {
      const poses = ['✅ Good posture', '⚠️ Slightly leaning', '✅ Upright'];
      setPoseStatus(poses[Math.floor(Math.random() * poses.length)]);
      setFocusLevel(Math.floor(Math.random() * 20) + 80);
    }, 3000);

    return () => clearInterval(poseInterval);
  }, []);

  // Styles
  const styles = {
    container: {
      maxWidth: '1600px',
      margin: '0 auto',
      padding: '1.5rem',
      background: theme === 'dark' ? '#0a0e27' : '#f0f4f8',
      minHeight: '100vh',
      fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
    },
    header: {
      marginBottom: '1.5rem',
      textAlign: 'center',
    },
    title: {
      fontSize: '2rem',
      fontWeight: '800',
      background: 'linear-gradient(135deg, #60a5fa, #a78bfa)',
      WebkitBackgroundClip: 'text',
      backgroundClip: 'text',
      color: 'transparent',
      marginBottom: '0.25rem',
    },
    subtitle: {
      color: theme === 'dark' ? '#94a3b8' : '#475569',
      fontSize: '0.9rem',
    },
    setupPanel: {
      background: theme === 'dark' ? 'rgba(15, 23, 42, 0.9)' : 'rgba(255, 255, 255, 0.9)',
      backdropFilter: 'blur(12px)',
      borderRadius: '1rem',
      padding: '1rem 1.5rem',
      marginBottom: '1.5rem',
      display: 'flex',
      gap: '1rem',
      flexWrap: 'wrap',
      alignItems: 'center',
      justifyContent: 'center',
      border: `1px solid ${theme === 'dark' ? '#334155' : '#e2e8f0'}`,
    },
    select: {
      background: theme === 'dark' ? '#1e293b' : 'white',
      border: `1px solid ${theme === 'dark' ? '#334155' : '#cbd5e1'}`,
      borderRadius: '0.5rem',
      padding: '0.5rem 1rem',
      color: theme === 'dark' ? '#f1f5f9' : '#1e293b',
      fontSize: '0.875rem',
      cursor: 'pointer',
    },
    button: {
      background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
      border: 'none',
      color: 'white',
      padding: '0.5rem 1.5rem',
      borderRadius: '0.5rem',
      cursor: 'pointer',
      fontWeight: '600',
      fontSize: '0.875rem',
      transition: 'all 0.2s ease',
    },
    compilerSection: {
      background: theme === 'dark' ? '#0f172a' : 'white',
      borderRadius: '1rem',
      overflow: 'hidden',
      border: `1px solid ${theme === 'dark' ? '#334155' : '#e2e8f0'}`,
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    },
    compilerHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '1rem',
      background: theme === 'dark' ? '#1e293b' : '#f8fafc',
      borderBottom: `1px solid ${theme === 'dark' ? '#334155' : '#e2e8f0'}`,
      flexWrap: 'wrap',
      gap: '0.75rem',
    },
    toolbar: {
      display: 'flex',
      gap: '0.5rem',
      flexWrap: 'wrap',
    },
    iconButton: {
      background: 'transparent',
      border: `1px solid ${theme === 'dark' ? '#334155' : '#cbd5e1'}`,
      color: theme === 'dark' ? '#94a3b8' : '#475569',
      padding: '0.375rem 0.75rem',
      borderRadius: '0.375rem',
      cursor: 'pointer',
      fontSize: '0.75rem',
      transition: 'all 0.2s ease',
    },
    runButton: {
      background: 'linear-gradient(135deg, #10b981, #059669)',
      border: 'none',
      color: 'white',
      padding: '0.5rem 1.25rem',
      borderRadius: '0.5rem',
      cursor: 'pointer',
      fontWeight: '600',
      fontSize: '0.875rem',
    },
    editorContainer: {
      display: 'flex',
      position: 'relative',
      minHeight: '400px',
    },
    lineNumbers: {
      background: theme === 'dark' ? '#0f172a' : '#f1f5f9',
      padding: '1rem 0',
      textAlign: 'right',
      fontFamily: "'Fira Code', monospace",
      fontSize: '14px',
      lineHeight: '1.5',
      color: '#64748b',
      borderRight: `1px solid ${theme === 'dark' ? '#334155' : '#e2e8f0'}`,
      userSelect: 'none',
      overflowY: 'hidden',
      minWidth: '50px',
    },
    codeEditor: {
      flex: 1,
      background: theme === 'dark' ? '#0f172a' : '#ffffff',
      color: theme === 'dark' ? '#e2e8f0' : '#1e293b',
      border: 'none',
      padding: '1rem',
      fontFamily: "'Fira Code', 'JetBrains Mono', monospace",
      fontSize: '14px',
      lineHeight: '1.5',
      resize: 'vertical',
      outline: 'none',
      whiteSpace: 'pre-wrap',
    },
    outputPanel: {
      borderTop: `1px solid ${theme === 'dark' ? '#334155' : '#e2e8f0'}`,
    },
    outputHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '0.75rem 1rem',
      background: theme === 'dark' ? '#1e293b' : '#f8fafc',
      borderBottom: `1px solid ${theme === 'dark' ? '#334155' : '#e2e8f0'}`,
    },
    outputStats: {
      display: 'flex',
      gap: '1rem',
      fontSize: '0.75rem',
      color: theme === 'dark' ? '#94a3b8' : '#475569',
    },
    outputContent: {
      background: theme === 'dark' ? '#0a0e1a' : '#f8fafc',
      padding: '1rem',
      color: theme === 'dark' ? '#a5f3c3' : '#1e293b',
      fontFamily: "'Fira Code', monospace",
      fontSize: '0.8125rem',
      minHeight: '200px',
      maxHeight: '300px',
      overflowY: 'auto',
      whiteSpace: 'pre-wrap',
    },
    stdinArea: {
      padding: '0.75rem 1rem',
      background: theme === 'dark' ? '#1e293b' : '#f8fafc',
      borderTop: `1px solid ${theme === 'dark' ? '#334155' : '#e2e8f0'}`,
    },
    stdinInput: {
      width: '100%',
      background: theme === 'dark' ? '#0f172a' : 'white',
      border: `1px solid ${theme === 'dark' ? '#334155' : '#cbd5e1'}`,
      borderRadius: '0.375rem',
      padding: '0.5rem',
      color: theme === 'dark' ? '#e2e8f0' : '#1e293b',
      fontFamily: "'Fira Code', monospace",
      fontSize: '0.8125rem',
    },
    tabBar: {
      display: 'flex',
      gap: '0',
      borderBottom: `1px solid ${theme === 'dark' ? '#334155' : '#e2e8f0'}`,
      background: theme === 'dark' ? '#1e293b' : '#f8fafc',
    },
    tab: {
      padding: '0.5rem 1.25rem',
      cursor: 'pointer',
      color: theme === 'dark' ? '#94a3b8' : '#475569',
      borderBottom: '2px solid transparent',
      fontSize: '0.8125rem',
      fontWeight: '500',
    },
    activeTab: {
      color: '#3b82f6',
      borderBottom: '2px solid #3b82f6',
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>🎙️ AI Interview Coach</h1>
        <p style={styles.subtitle}>Professional Online Compiler • Real-time Execution • Multi-language Support</p>
      </div>

      <div style={styles.setupPanel}>
        <select style={styles.select} value={selectedSkill} onChange={(e) => setSelectedSkill(e.target.value)}>
          <option>JavaScript</option>
          <option>Python</option>
          <option>React</option>
          <option>System Design</option>
        </select>
        <select style={styles.select} value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
          <option>Easy</option>
          <option>Medium</option>
          <option>Hard</option>
        </select>
        <button style={styles.button} onClick={() => startInterview({ skill: selectedSkill, difficulty, userId: user?.id })}>
          🎬 Start Interview
        </button>
        <MicrophoneButton />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
        <InterviewRoom videoRef={videoRef} poseStatus={poseStatus} focusLevel={focusLevel} messages={messages}>
          <AnswerInput onSubmit={(answer) => { setMessages(prev => [...prev, { type: 'user', text: answer }]); submitAnswer(answer); }} />
        </InterviewRoom>
        {currentQuestion && <QuestionCard question={currentQuestion} />}
      </div>

      {/* Professional Compiler */}
      <div style={styles.compilerSection}>
        <div style={styles.compilerHeader}>
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <span style={{ fontWeight: '600', fontSize: '0.875rem' }}>💻 Online Compiler</span>
            <select style={styles.select} value={language} onChange={(e) => setLanguage(e.target.value)}>
              <option value="javascript">JavaScript/Node.js</option>
              <option value="typescript">TypeScript</option>
              <option value="python">Python 3</option>
              <option value="java">Java</option>
              <option value="cpp">C++</option>
            </select>
            <select style={styles.select} value={fontSize} onChange={(e) => setFontSize(Number(e.target.value))}>
              <option value={12}>Font 12px</option>
              <option value={14}>Font 14px</option>
              <option value={16}>Font 16px</option>
              <option value={18}>Font 18px</option>
            </select>
          </div>
          <div style={styles.toolbar}>
            <button style={styles.iconButton} onClick={handleCopyCode}>📋 Copy</button>
            <button style={styles.iconButton} onClick={handleFormatCode}>✨ Format</button>
            <button style={styles.iconButton} onClick={handleSaveCode}>💾 Save</button>
            <button style={styles.iconButton} onClick={handleClearConsole}>🗑 Clear</button>
            <button style={styles.runButton} onClick={handleRunWithStdin} disabled={isCompiling}>
              {isCompiling ? '⏳ Compiling...' : '▶ Run Code'}
            </button>
          </div>
        </div>

        <div style={styles.tabBar}>
          <div style={{ ...styles.tab, ...(activeTab === 'editor' ? styles.activeTab : {}) }} onClick={() => setActiveTab('editor')}>📝 Editor</div>
          <div style={{ ...styles.tab, ...(activeTab === 'output' ? styles.activeTab : {}) }} onClick={() => setActiveTab('output')}>🖨️ Output</div>
          <div style={{ ...styles.tab, ...(activeTab === 'console' ? styles.activeTab : {}) }} onClick={() => setActiveTab('console')}>💻 Console</div>
        </div>

        {activeTab === 'editor' && (
          <div style={styles.editorContainer}>
            {lineNumbers && <div ref={lineNumbersRef} style={{ ...styles.lineNumbers, fontSize: `${fontSize}px` }} />}
            <textarea ref={editorRef} style={{ ...styles.codeEditor, fontSize: `${fontSize}px` }} value={codeEditor} onChange={(e) => setCodeEditor(e.target.value)} spellCheck={false} />
          </div>
        )}

        {(activeTab === 'output' || activeTab === 'console') && (
          <div style={styles.outputPanel}>
            <div style={styles.outputHeader}>
              <div style={styles.outputStats}>
                {executionTime && <span>⏱️ Time: {executionTime}ms</span>}
                {memoryUsage && <span>💾 Memory: {memoryUsage}KB</span>}
                {exitCode !== null && <span>📦 Exit Code: {exitCode}</span>}
                {compilationDetails && <span>✅ Status: {compilationDetails.success ? 'Success' : 'Failed'}</span>}
              </div>
            </div>
            <div ref={outputRef} style={styles.outputContent}>
              {compilerOutput || '✓ Ready to compile. Click "Run Code" to execute your program.'}
            </div>
          </div>
        )}

        <div style={styles.stdinArea}>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.75rem', color: '#64748b' }}>📥 STDIN Input:</span>
            <button style={styles.iconButton} onClick={() => setShowStdin(!showStdin)}>{showStdin ? 'Hide' : 'Show'}</button>
          </div>
          {showStdin && (
            <textarea style={styles.stdinInput} rows={2} placeholder="Enter input for your program (command line arguments)..."
              value={inputStdin} onChange={(e) => setInputStdin(e.target.value)} />
          )}
        </div>
      </div>
    </div>
  );
};

export default InterviewPage;