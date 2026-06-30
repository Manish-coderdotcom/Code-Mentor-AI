Implementation Plan - New Features: Interactive Skill Tree, Live Runner & AI Chat
We will add three highly engaging, premium features to Code Mentor AI to make it an active, gamified learning platform:

Interactive SVG Developer Skill Tree (on the Dashboard Overview):

A visual node-based dependency map representing different coding domains (Data Structures, Algorithms, Memory Safety, Concurrency, Databases).
Nodes will dynamically update colors (Neon Emerald = Mastered, Orange = Intermediate, Red = Gap Identified) based on the user's performance in the Adaptive Test and AI Code Analyzer.
Hovering/clicking a node will display a tooltip with custom learning paths and resources.
Live Test Case Runner (Interactive Sandbox):

Enhances the AI Code Analyzer. We will add a coding challenge section where users can write JavaScript code for small algorithms (e.g. Fibonacci, Two Sum, Reverse String).
A new "Run Code Test Cases" button that safely executes the user's code in-browser and displays a test runner terminal showing assertions (e.g. Assert: reverseString("hello") === "olleh" | Status: PASSED).
AI Coding Mentor Chat:

A conversational sidebar component next to the Code Workspace.
Allows users to ask questions like "Why is a memory leak bad?" or "Explain how to fix my N+1 query" and receive simulated, context-aware coding advice with typing animations and syntax-highlighted solutions.
Proposed Changes
[Code Mentor AI App]
[MODIFY] 
index.html
Add a new "Skill Progress Map" container in the Dashboard View showing the interactive SVG Skill Tree.
In the AI Code Analyzer View, split the left panel into tabs: "Static Scanner" and "Coding Sandbox".
Add a "Test Case Results" console under the Sandbox editor.
Add an "AI Mentor Chat" sliding drawer panel on the right side of the screen.
[MODIFY] 
style.css
Styling for SVG Skill Tree (animations, glowing active states, hover effects, line connectors).
Sandbox styling: Test runner terminal with colored pass/fail tags, challenge description panel.
AI Chat drawer styling: Message speech bubbles (User vs. AI Mentor), chat input box with send button, floating chat button.
[MODIFY] 
app.js
Skill Tree Logic: Function updateSkillTree() to recalculate domain proficiency levels based on IRT ability ($\theta$) and static code analysis scores, modifying SVG node colors and tooltip texts.
Sandbox Challenges Bank: List of 3 coding challenges with starter templates, test inputs, and expected outputs.
Sandbox Runner Logic: Function runSandboxTests() using browser JS execution sandbox to evaluate code and output test case results to the terminal.
AI Chat Logic: Message history state, floating window toggle, and a responsive chatbot generator that answers coding questions, particularly giving hints for the active code snippet or IRT test questions.
Verification Plan
Manual Verification
Open http://localhost:8080/index.html in the browser.
Verify the SVG Skill Tree renders correctly on the main dashboard.
Run an Adaptive Test, complete it, and verify the Skill Tree nodes dynamically color-code themselves according to performance.
Go to the AI Code Analyzer, switch to the "Coding Sandbox" tab, write correct and incorrect code for the "Two Sum" challenge, and verify the Test Case Runner prints green PASSED or red FAILED statements.
Click the floating "AI Mentor" bubble to open the Chat drawer, type questions, and verify the simulated mentor returns formatting answers with typing animations.# Code-Mentor-AI
