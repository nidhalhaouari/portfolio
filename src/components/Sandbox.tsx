import { useState, useEffect } from "react";
import { Play, RefreshCw, Terminal, Code2 } from "lucide-react";
import Section from "./Section";
import { motion } from "framer-motion";

type Language = 'javascript' | 'python';

const defaultJSCode = `// Welcome to the Playground!
// Try writing some JavaScript here.

const greet = (name) => {
  return \`Hello, \${name}!\`;
};

console.log(greet("Recruiter"));
console.log("This is a live sandbox.");
`;

const defaultPyCode = `# Welcome to the Python Playground!
# Try writing some Python here.

def greet(name):
    return f"Hello, {name}!"

print(greet("Recruiter"))
print("This is a live Python sandbox.")
`;

const Sandbox = () => {
    const [language, setLanguage] = useState<Language>('javascript');
    const [code, setCode] = useState(defaultJSCode);
    const [output, setOutput] = useState<string[]>([]);
    const [isError, setIsError] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [pyodide, setPyodide] = useState<any>(null);

    // Load Pyodide when component mounts
    useEffect(() => {
        const loadPyodide = async () => {
            try {
                // @ts-ignore
                const pyodideInstance = await window.loadPyodide({
                    indexURL: "https://cdn.jsdelivr.net/pyodide/v0.24.1/full/"
                });
                setPyodide(pyodideInstance);
            } catch (error) {
                console.error("Failed to load Pyodide:", error);
            }
        };
        loadPyodide();
    }, []);

    const switchLanguage = (lang: Language) => {
        setLanguage(lang);
        setCode(lang === 'javascript' ? defaultJSCode : defaultPyCode);
        setOutput([]);
        setIsError(false);
    };

    const runJavaScript = () => {
        setIsError(false);
        const logs: string[] = [];

        // Mock console.log
        const originalLog = console.log;
        console.log = (...args) => {
            logs.push(args.map(arg => String(arg)).join(" "));
        };

        try {
            // eslint-disable-next-line no-new-func
            new Function(code)();
            setOutput(logs.length > 0 ? logs : ["Code executed successfully (no output)"]);
        } catch (err: any) {
            setIsError(true);
            setOutput([err.toString()]);
        } finally {
            console.log = originalLog;
        }
    };

    const runPython = async () => {
        if (!pyodide) {
            setIsError(true);
            setOutput(["Python runtime is still loading... Please wait."]);
            return;
        }

        setIsError(false);
        setIsLoading(true);
        const logs: string[] = [];

        try {
            // Redirect stdout to capture print statements
            pyodide.runPython(`
import sys
from io import StringIO
sys.stdout = StringIO()
            `);

            // Run user code
            pyodide.runPython(code);

            // Get output
            const stdout = pyodide.runPython("sys.stdout.getvalue()");
            if (stdout) {
                logs.push(...stdout.trim().split('\n'));
            }

            setOutput(logs.length > 0 ? logs : ["Code executed successfully (no output)"]);
        } catch (err: any) {
            setIsError(true);
            setOutput([err.toString()]);
        } finally {
            setIsLoading(false);
        }
    };

    const runCode = () => {
        if (language === 'javascript') {
            runJavaScript();
        } else {
            runPython();
        }
    };

    const currentFileName = language === 'javascript' ? 'script.js' : 'script.py';
    const fileIcon = language === 'javascript' ? 'text-yellow-400' : 'text-blue-400';

    return (
        <Section id="playground" title="Playground">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="bg-[#1e1e1e] rounded-xl overflow-hidden shadow-2xl border border-slate-800 font-mono text-sm"
                >
                    {/* Language Tabs */}
                    <div className="bg-[#252526] px-4 flex items-center gap-2 border-b border-[#333]">
                        <button
                            onClick={() => switchLanguage('javascript')}
                            className={`px-4 py-2 text-sm transition-colors ${language === 'javascript'
                                ? 'bg-[#1e1e1e] text-[#d4d4d4] border-t-2 border-blue-500'
                                : 'text-slate-500 hover:text-slate-400'
                                }`}
                        >
                            JavaScript
                        </button>
                        <button
                            onClick={() => switchLanguage('python')}
                            className={`px-4 py-2 text-sm transition-colors ${language === 'python'
                                ? 'bg-[#1e1e1e] text-[#d4d4d4] border-t-2 border-blue-500'
                                : 'text-slate-500 hover:text-slate-400'
                                }`}
                        >
                            Python
                        </button>
                    </div>

                    {/* VSCode Header */}
                    <div className="bg-[#252526] px-4 py-2 flex items-center justify-between border-b border-[#333]">
                        <div className="flex items-center gap-2">
                            <div className="flex gap-1.5">
                                <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
                                <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
                                <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
                            </div>
                            <span className="ml-4 text-slate-400 flex items-center gap-2">
                                <Code2 size={14} className={fileIcon} />
                                {currentFileName}
                            </span>
                        </div>
                        <div className="flex gap-2">
                            <button
                                onClick={() => setCode(language === 'javascript' ? defaultJSCode : defaultPyCode)}
                                className="p-1.5 hover:bg-[#333] rounded text-slate-400 transition-colors"
                                title="Reset"
                            >
                                <RefreshCw size={16} />
                            </button>
                            <button
                                onClick={runCode}
                                disabled={isLoading}
                                className="flex items-center gap-2 px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <Play size={14} />
                                {isLoading ? 'Running...' : 'Run'}
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 h-[400px]">
                        {/* Editor */}
                        <div className="relative border-r border-[#333]">
                            <textarea
                                value={code}
                                onChange={(e) => setCode(e.target.value)}
                                className="w-full h-full bg-[#1e1e1e] text-[#d4d4d4] p-4 resize-none focus:outline-none font-mono leading-relaxed"
                                spellCheck={false}
                            />
                        </div>

                        {/* Output */}
                        <div className="bg-[#1e1e1e] flex flex-col">
                            <div className="px-4 py-2 bg-[#252526] border-b border-[#333] text-slate-400 flex items-center gap-2">
                                <Terminal size={14} />
                                <span>Console Output</span>
                            </div>
                            <div className="p-4 flex-1 overflow-auto font-mono">
                                {output.length === 0 ? (
                                    <span className="text-slate-600 italic">
                                        {language === 'javascript' ? '// Output will appear here...' : '# Output will appear here...'}
                                    </span>
                                ) : (
                                    output.map((line, i) => (
                                        <div key={i} className={`mb-1 ${isError ? "text-red-400" : "text-green-400"}`}>
                                            <span className="text-slate-600 mr-2">{">"}</span>
                                            {line}
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </Section>
    );
};

export default Sandbox;
