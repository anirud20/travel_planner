# PlanIt - Multi-Agent AI Travel Planner

PlanIt is a high-fidelity prototype of a multi-agent AI system designed to plan custom travel itineraries in India. It visualizes real-time reasoning and feasibility analysis through a collaborative network of AI agents.

## 🚀 Features

- **Multi-Agent Orchestration**: Watch as specialized agents (Preference Interpreter, Budget Analyst, Scheduler, and Data Retrieval) work together.
- **Natural Language Processing**: Auto-detects locations, activities, and preferences from user input.
- **Fatigue-Aware Scheduling**: Intelligently adjusts itineraries based on arrival times (e.g., late-night arrivals trigger a "Rest Day").
- **Budget Analysis**: Real-time feasibility checks and breakdown of expenses.
- **Interactive UI**: Built with React, Tailwind CSS, and Framer Motion for a smooth, modern experience.

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React

## 📦 Installation

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## 🤖 Agent Roles

- **Preference Interpreter (PI)**: Extracts intent and locations from natural language.
- **Budget Analyst (BA)**: Ensures the plan stays within the specified financial constraints.
- **Scheduler & Geo (SG)**: Handles route optimization and arrival-time logic.
- **Data Retrieval (DR)**: Simulates verification of availability and real-world data.

## 📄 License

MIT
