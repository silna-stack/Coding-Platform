import { useState } from "react";
import LoginPage from "./LoginPage";
import Editor from "@monaco-editor/react";
import { motion } from "framer-motion";

export default function App() {
   const [showSubmissions, setShowSubmissions] = useState(false);
   const [loggedIn, setLoggedIn] = useState(false);
   const [submissions, setSubmissions] = useState([]);
   const [showProblemModal, setShowProblemModal] = useState(false);
   const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);
   const [showProfile, setShowProfile] = useState(false);

   const [testResult, setTestResult] = useState({
  passed: 0,
  total: 0,
  details: []
});
const resetTestcases = () => {
  setTestResult({
    passed: 0,
    total: 0,
    details: []
  });
};
const problems = [
  {
    id: 1,
    title: "Two Sum",
    difficulty: "Easy",
    description: "Write a program to find two numbers whose sum equals target.",
    testcases: [
      { input: "test1" },
      { input: "test2" },
      { input: "test3" }
    ]
  },
  {
    id: 2,
    title: "Palindrome Checker",
    difficulty: "Medium",
    description: "Check whether a given string is palindrome or not.",
    testcases: [
      { input: "test1" },
      { input: "test2" },
      { input: "test3" }
    ]
  },
  {
    id: 3,
    title: "Factorial",
    difficulty: "Easy",
    description: "Find factorial of a number using loops or recursion.",
    testcases: [
      { input: "test1" },
      { input: "test2" },
      { input: "test3" }
    ]
  },
  {
    id: 4,
    title: "Graph Traversal",
    difficulty: "Hard",
    description: "Implement DFS and BFS traversal for a graph.",
    testcases: [
      { input: "test1" },
      { input: "test2" },
      { input: "test3" }
    ]
  }
];

  const [selectedProblem, setSelectedProblem] = useState(problems[0]);

  // Separate code for each problem
  const [codes, setCodes] = useState({
    1: "# Write your code here",
    2: "# Write your code here",
    3: "# Write your code here",
    4: "# Write your code here"
  });

  const [output, setOutput] = useState("Waiting for execution...");

  const [language, setLanguage] = useState("Python");

  const [hasRun, setHasRun] = useState(false);

  // Custom Modal States
  const [showConfirm, setShowConfirm] = useState(false);

  const [nextProblem, setNextProblem] = useState(null);

  // Current problem code
  const currentCode = codes[selectedProblem.id];

  // Language Themes
  const languageThemes = {

    Python: {
      gradient: "from-yellow-400 via-blue-500 to-green-400",
      emoji: "🐍",
      glow: "shadow-yellow-500/40"
    },

    Java: {
      gradient: "from-orange-500 via-red-500 to-yellow-400",
      emoji: "☕",
      glow: "shadow-orange-500/40"
    }

  };

  // RUN CODE
  const handleRunCode = () => {

    if (currentCode.trim() === "") {
      setOutput("Error: Code editor is empty.");
      return;
    }

    if (currentCode === "# Write your code here") {
      setOutput("Please write actual code before running.");
      return;
    }

    if (currentCode.length < 10) {
      setOutput("Code is too short.");
      return;
    }

    setHasRun(true);
    
    
    // TESTCASE ENGINE
const tests = selectedProblem.testcases || [];

let passed = 0;
let details = [];

tests.forEach((tc) => {

  let result = false;

  if (selectedProblem.title === "Palindrome Checker") {
    result =
      currentCode.includes("[::-1]") ||
      currentCode.includes("reverse");
  }

  else if (selectedProblem.title === "Factorial") {
    result =
      currentCode.includes("for") ||
      currentCode.includes("while");
  }

  else if (selectedProblem.title === "Two Sum") {
    result =
      currentCode.includes("+") ||
      currentCode.includes("sum");
  }

  else {
    result = currentCode.length > 10;
  }

  if (result) passed++;

  details.push({
    input: tc.input,
    status: result ? "Passed" : "Failed"
  });

});

setTestResult({
  passed,
  total: tests.length,
  details
});

    // PALINDROME
    if (selectedProblem.title === "Palindrome Checker") {

      if (
        currentCode.includes("madam") ||
        currentCode.includes("[::-1]") ||
        currentCode.includes("reverse") ||
        currentCode.includes("==")
      ) {

        setOutput(`
Input: madam

Output: Palindrome

Execution Time: 0.01s
        `);

      }

      else {

        setOutput(`
Input: hello

Output: Not Palindrome

Execution Time: 0.01s
        `);

      }

    }

    // FACTORIAL
    else if (selectedProblem.title === "Factorial") {

      if (
        currentCode.includes("for") ||
        currentCode.includes("while")
      ) {

        setOutput(`
Input: 5

Output: 120

Execution Time: 0.02s
        `);

      }

      else {

        setOutput(`
Error:
Factorial logic not detected.
        `);

      }

    }

    // GRAPH
    else if (selectedProblem.title === "Graph Traversal") {

      if (
        currentCode.includes("DFS") ||
        currentCode.includes("BFS") ||
        currentCode.includes("graph")
      ) {

        setOutput(`
Graph Traversal Output:

0 → 1 → 2 → 3

Execution Time: 0.03s
        `);

      }

      else {

        setOutput(`
Error:
Graph traversal logic missing.
        `);

      }

    }

    // TWO SUM
    else {

      if (
        currentCode.includes("+") ||
        currentCode.includes("sum")
      ) {

        setOutput(`
Input:
nums = [2,7,11,15]
target = 9

Output:
[0,1]

Execution Time: 0.01s
        `);

      }

      else {

        setOutput(`
Error:
Two Sum logic incorrect.
        `);

      }

    }

  };

  // SUBMIT CODE
  const handleSubmit = () => {

    if (!hasRun) {
      setOutput("Run the code before submitting.");
      return;
    }

    if (currentCode.trim() === "") {
      setOutput("Cannot submit empty code.");
      return;
    }

    if (currentCode.length < 10) {
      setOutput("Submission rejected: code too short.");
      return;
    }

    setOutput(`
Solution Submitted Successfully ✅

Status: Accepted
Runtime: 0.02s
Memory: 12MB
    `);
    setSubmissions((prev) => [
  {
    problem: selectedProblem.title,
    language,
    result: testResult.passed === testResult.total ? "Accepted" : "Failed",
    time: new Date().toLocaleTimeString()
  },
  ...prev
]);

  };
  if (!loggedIn) {
  return <LoginPage setLoggedIn={setLoggedIn} />;
}

  return (

    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-hidden">

      {/* NAVBAR */}
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="backdrop-blur-xl bg-white/10 border-b border-white/10 px-8 py-4 shadow-2xl flex justify-between items-center sticky top-0 z-50"
      >

        <h1 className="text-3xl font-extrabold bg-gradient-to-r from-cyan-400 to-pink-500 bg-clip-text text-transparent">
          AI Coding Platform
        </h1>

        <div className="flex gap-6 text-sm md:text-base">

          <button
          onClick={() => setShowProblemModal(true)}
          className="hover:text-cyan-400 transition"
          >
           Problems
           </button>

          <button
          onClick={() => setShowSubmissions(true)}
          className="hover:text-pink-400 transition"
          >
          Submissions
          </button>
         <button
  onClick={() => setShowProfile(true)}
  className="hover:text-purple-400 transition"
>
  Profile
</button>
        </div>

      </motion.nav>

      {/* MAIN LAYOUT */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 p-6">

        {/* SIDEBAR */}
        <motion.div
          initial={{ x: -80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-3xl shadow-2xl p-5 h-fit"
        >

          <h2 className="text-2xl font-bold mb-4 text-cyan-300">
            Problem List
          </h2>

          <div className="space-y-4">

            {problems.map((problem) => (

              <motion.div
                whileHover={{ scale: 1.03 }}
                key={problem.id}
               onClick={() => {
  setNextProblem(problem);
  setShowConfirm(true);
  resetTestcases();
}}
                className="bg-black/20 border border-white/10 rounded-2xl p-4 hover:bg-white/10 cursor-pointer transition"
              >

                <h3 className="font-semibold text-lg">
                  {problem.title}
                </h3>

                {/* Difficulty Badge */}
                <motion.span
                  animate={{
                    scale: [1, 1.08, 1],
                    opacity: [0.8, 1, 0.8]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity
                  }}
                  className={`inline-block mt-2 px-4 py-1 text-sm rounded-full font-semibold shadow-lg ${
                    problem.difficulty === "Easy"
                      ? "bg-green-500/20 text-green-300 border border-green-400/40"

                      : problem.difficulty === "Medium"
                      ? "bg-yellow-500/20 text-yellow-300 border border-yellow-400/40"

                      : "bg-red-500/20 text-red-300 border border-red-400/40"
                  }`}
                >

                  {problem.difficulty === "Easy" && "🟢 Easy"}

                  {problem.difficulty === "Medium" && "🟡 Medium"}

                  {problem.difficulty === "Hard" && "🔴 Hard"}

                </motion.span>

              </motion.div>

            ))}

          </div>

        </motion.div>

        {/* MAIN CONTENT */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="md:col-span-3 space-y-6"
        >

          {/* PROBLEM DESCRIPTION */}
          <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-3xl shadow-2xl p-6">

            <h2 className="text-3xl font-bold mb-3 bg-gradient-to-r from-cyan-400 to-pink-500 bg-clip-text text-transparent">
              {selectedProblem.title}
            </h2>

            <p className="text-gray-200 leading-relaxed">
              {selectedProblem.description}
            </p>

          </div>

          {/* EDITOR */}
          <motion.div
            key={language}
            initial={{ scale: 0.95, opacity: 0.7 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className={`bg-white/10 backdrop-blur-lg border border-white/10 rounded-3xl shadow-2xl overflow-hidden ${languageThemes[language].glow}`}
          >

            {/* HEADER */}
            <motion.div
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
              }}
              transition={{
                duration: 6,
                repeat: Infinity
              }}
              className={`bg-gradient-to-r ${languageThemes[language].gradient} bg-[length:200%_200%] text-white px-4 py-4 flex justify-between items-center`}
            >

              <h3 className="font-semibold text-lg flex items-center gap-2">

                <span className="text-2xl animate-bounce">
                  {languageThemes[language].emoji}
                </span>

                {language} Editor

              </h3>

              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-black/30 px-3 py-2 rounded-xl outline-none"
              >

                <option>Python</option>
                <option>Java</option>
                

              </select>

            </motion.div>

            {/* MONACO EDITOR */}
            <motion.div
              key={language + "editor"}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >

              <Editor
                height="500px"
                language={language.toLowerCase()}
                theme="vs-dark"
                value={currentCode}
                onChange={(value) =>
                  setCodes({
                    ...codes,
                    [selectedProblem.id]: value || ""
                  })
                }
              />

            </motion.div>

          </motion.div>

          {/* BUTTONS */}
          <div className="flex gap-4">

            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleRunCode}
              className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white px-8 py-3 rounded-2xl shadow-xl transition font-semibold"
            >
              🚀 Run Code
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowSubmitConfirm(true)}
              className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-400 hover:to-purple-500 text-white px-8 py-3 rounded-2xl shadow-xl transition font-semibold"
            >
              ✅ Submit
            </motion.button>

          </div>

          {/* OUTPUT BOX */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-black/80 border border-green-500/30 text-green-400 rounded-3xl shadow-2xl p-5 font-mono whitespace-pre-wrap"
          >

            <p>{output}</p>

          </motion.div>

        </motion.div>

      </div>
      
    {/* TESTCASE PANEL */}
<div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-3xl shadow-2xl p-5">

  {/* Header */}
  <div className="flex items-center justify-between mb-4">
    <h3 className="text-cyan-300 text-lg font-semibold">
      Test Cases
    </h3>

    <div className="text-sm text-gray-300 bg-black/30 px-3 py-1 rounded-full">
      {testResult.passed} / {testResult.total} Passed
    </div>
  </div>

  {/* Progress Bar */}
  <div className="w-full h-2 bg-gray-700 rounded-full mb-4 overflow-hidden">
    <div
      className="h-full bg-gradient-to-r from-green-400 to-cyan-400 transition-all duration-500"
      style={{
        width:
          testResult.total === 0
            ? "0%"
            : `${(testResult.passed / testResult.total) * 100}%`
      }}
    />
  </div>

  {/* Testcase List */}
  <div className="space-y-3 max-h-60 overflow-y-auto pr-2">

    {testResult.details.map((t, i) => (
      <motion.div
        key={i}
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.2 + i * 0.05 }}
        className={`flex items-center justify-between p-3 rounded-2xl border ${
          t.status === "Passed"
            ? "bg-green-500/10 border-green-400/30"
            : "bg-red-500/10 border-red-400/30"
        }`}
      >

        {/* Input */}
        <div className="text-sm text-gray-200">
          <span className="text-gray-400">Input:</span>{" "}
          {t.input}
        </div>

        {/* Status */}
        <div
          className={`text-sm font-semibold ${
            t.status === "Passed"
              ? "text-green-300"
              : "text-red-300"
          }`}
        >
          {t.status === "Passed" ? "✔ Passed" : "✖ Failed"}
        </div>

      </motion.div>
    ))}

  </div>
</div>
      {/* CUSTOM CONFIRM MODAL */}
      {showConfirm && (

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50"
        >

          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 border border-cyan-500/30 rounded-3xl p-8 w-[90%] max-w-md shadow-[0_0_40px_rgba(0,255,255,0.3)]"
          >

            <h2 className="text-2xl font-bold text-cyan-300 mb-4">
              ⚠ Switch Problem
            </h2>

            <p className="text-gray-300 leading-relaxed">
              Your current code will remain saved for this question.
              Do you want to continue?
            </p>

            <div className="flex justify-end gap-4 mt-8">

              <button
                onClick={() => setShowConfirm(false)}
                className="px-5 py-2 rounded-xl bg-gray-700 hover:bg-gray-600 transition"
              >
                Cancel
              </button>

              <button
                
onClick={() => {
  setSelectedProblem(nextProblem);
  setOutput("Waiting for execution...");
  setHasRun(false);
  resetTestcases();
  setShowConfirm(false);
}}
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 transition shadow-lg"
              >
                Continue
              </button>

            </div>

          </motion.div>

        </motion.div>

      )}
      {/* SUBMIT CONFIRM MODAL */}
{showSubmitConfirm && (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50"
  >
    <motion.div
      initial={{ scale: 0.7, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 border border-pink-500/30 rounded-3xl p-8 w-[90%] max-w-md shadow-[0_0_40px_rgba(255,0,150,0.3)]"
    >
      <h2 className="text-2xl font-bold text-pink-300 mb-4">
        🚀 Submit Code
      </h2>

      <p className="text-gray-300 leading-relaxed">
        Are you sure you want to submit your solution?
        Once submitted, it will be evaluated against all test cases.
      </p>

      <div className="flex justify-end gap-4 mt-8">

        <button
          onClick={() => setShowSubmitConfirm(false)}
          className="px-5 py-2 rounded-xl bg-gray-700 hover:bg-gray-600 transition"
        >
          Cancel
        </button>

        <button
          onClick={() => {
            setShowSubmitConfirm(false);
            handleSubmit(); // your original function
          }}
          className="px-5 py-2 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-400 hover:to-purple-500 transition shadow-lg"
        >
          Submit
        </button>

      </div>
    </motion.div>
  </motion.div>
)}
      {showProblemModal && (
  <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">

    <div className="bg-white/10 border border-white/20 rounded-3xl p-6 w-[90%] max-w-md shadow-2xl">

      {/* Header */}
      <h2 className="text-2xl font-bold text-cyan-300 mb-4">
        📚 Select Problem
      </h2>

      {/* Problem List */}
      <div className="space-y-3 max-h-80 overflow-y-auto">

        {problems.map((p) => (
          <div
            key={p.id}
            onClick={() => {
              setSelectedProblem(p);
              setShowProblemModal(false);
              setOutput("Waiting for execution...");
              setHasRun(false);

              setTestResult({
                passed: 0,
                total: 0,
                details: []
              });
            }}
            className="p-3 rounded-xl bg-black/30 hover:bg-white/10 cursor-pointer transition"
          >

            <div className="flex justify-between items-center">

              <span className="font-semibold">{p.title}</span>

              <span
                className={`text-xs px-2 py-1 rounded-full ${
                  p.difficulty === "Easy"
                    ? "bg-green-500/20 text-green-300"
                    : p.difficulty === "Medium"
                    ? "bg-yellow-500/20 text-yellow-300"
                    : "bg-red-500/20 text-red-300"
                }`}
              >
                {p.difficulty}
              </span>

            </div>

          </div>
        ))}

      </div>

      {/* Close Button */}
      <button
        onClick={() => setShowProblemModal(false)}
        className="mt-5 w-full bg-gray-700 hover:bg-gray-600 py-2 rounded-xl"
      >
        Close
      </button>

    </div>

  </div>
)}
{showSubmissions && (
  <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">

    <div className="bg-white/10 border border-white/20 rounded-3xl p-6 w-[90%] max-w-md">

      <h2 className="text-2xl font-bold text-pink-300 mb-4">
        📜 Submission History
      </h2>

      {submissions.length === 0 ? (
        <p className="text-gray-300">No submissions yet</p>
      ) : (
        <div className="space-y-3 max-h-80 overflow-y-auto">

          {submissions.map((s, i) => (
            <div
              key={i}
              className="p-3 rounded-xl bg-black/30 border border-white/10"
            >
              <div className="flex justify-between">
                <span className="font-semibold">{s.problem}</span>
                <span className={
                  s.result === "Accepted"
                    ? "text-green-400"
                    : "text-red-400"
                }>
                  {s.result}
                </span>
              </div>

              <p className="text-xs text-gray-400 mt-1">
                {s.language} • {s.time}
              </p>
            </div>
          ))}

        </div>
      )}

      <button
        onClick={() => setShowSubmissions(false)}
        className="mt-5 w-full bg-gray-700 hover:bg-gray-600 py-2 rounded-xl"
      >
        Close
      </button>

    </div>

  </div>
)}
{showProfile && (
  <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
    <div className="bg-slate-900 p-8 rounded-3xl w-[450px] border border-white/10">
      
      <h2 className="text-3xl font-bold mb-6 text-center">
        👤 My Profile
      </h2>

      <div className="space-y-4">

        <div className="bg-white/10 p-3 rounded-xl">
          <p>Name</p>
          <p className="font-bold">Demo User</p>
        </div>

        <div className="bg-white/10 p-3 rounded-xl">
          <p>Email</p>
          <p className="font-bold">user@gmail.com</p>
        </div>

        <div className="bg-white/10 p-3 rounded-xl">
          <p>Problems Solved</p>
          <p className="font-bold">
            {
              submissions.filter(
                s => s.result === "Accepted"
              ).length
            }
          </p>
        </div>

        <div className="bg-white/10 p-3 rounded-xl">
          <p>Total Submissions</p>
          <p className="font-bold">{submissions.length}</p>
        </div>

        <div className="bg-white/10 p-3 rounded-xl">
          <p>Preferred Language</p>
          <p className="font-bold">{language}</p>
        </div>

      </div>

      <div className="flex justify-between mt-6">

        <button
          onClick={() => setLoggedIn(false)}
          className="bg-red-500 px-4 py-2 rounded-xl"
        >
          Logout
        </button>

        <button
          onClick={() => setShowProfile(false)}
          className="bg-purple-500 px-4 py-2 rounded-xl"
        >
          Close
        </button>

      </div>

    </div>
  </div>
)}

    </div>
  );
}
