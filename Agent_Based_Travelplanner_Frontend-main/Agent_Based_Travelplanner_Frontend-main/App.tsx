
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import AgentPanel from './components/AgentPanel';
import FinalPlan from './components/FinalPlan';
import StayFoodPlanner from './components/StayFoodPlanner';
import { 
  TripDetails, 
  AgentData, 
  AgentStatus, 
  VerificationLevel, 
  PlanResult,
  ItineraryDay
} from './types';
import { INDIAN_STATES, MOCK_TAGS, AGENT_ROLES } from './constants';

const App: React.FC = () => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [tripDetails, setTripDetails] = useState<TripDetails>({
    state: '',
    duration: 5,
    people: 2,
    budget: 50000,
    arrivalCity: '',
    arrivalTime: '10:00'
  });
  const [naturalLanguage, setNaturalLanguage] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeTags, setActiveTags] = useState<string[]>([]);
  const [detectedEntities, setDetectedEntities] = useState<{locations: string[], activities: string[]}>({
    locations: [],
    activities: []
  });
  
  const [agents, setAgents] = useState<AgentData[]>([
    { id: 'pi', name: 'Preference Interpreter', role: AGENT_ROLES.PI, status: AgentStatus.IDLE, output: [] },
    { id: 'ba', name: 'Budget Analyst', role: AGENT_ROLES.BA, status: AgentStatus.IDLE, output: [] },
    { id: 'sg', name: 'Scheduler & Geo', role: AGENT_ROLES.SG, status: AgentStatus.IDLE, output: [] },
    { id: 'dr', name: 'Data Retrieval', role: AGENT_ROLES.DR, status: AgentStatus.IDLE, output: [] },
  ]);

  const [finalPlan, setFinalPlan] = useState<PlanResult | null>(null);

  // Auto-detect tags and entities (MOCK Logic)
  useEffect(() => {
    const text = naturalLanguage.toLowerCase();
    
    // Tag detection
    const newTags: string[] = [];
    if (text.includes('beach')) newTags.push('1');
    if (text.includes('view') || text.includes('hill')) newTags.push('2');
    if (text.includes('vegan') || text.includes('food')) newTags.push('3');
    if (text.includes('bath') || text.includes('room')) newTags.push('4');
    if (text.includes('quiet')) newTags.push('5');
    setActiveTags(newTags);

    // Entity detection (Mocked based on Indian geography keywords)
    const locations = [];
    if (text.includes('munnar')) locations.push('Munnar');
    if (text.includes('alleppey')) locations.push('Alleppey');
    if (text.includes('temple')) locations.push('Sree Padmanabhaswamy Temple');
    if (text.includes('fort')) locations.push('Fort Kochi');
    if (text.includes('goa')) locations.push('Goa Coast');
    
    const activities = [];
    if (text.includes('trek')) activities.push('Hiking');
    if (text.includes('boat')) activities.push('Houseboat stay');
    if (text.includes('sight')) activities.push('Local Sightseeing');
    if (text.includes('yoga')) activities.push('Yoga Session');

    setDetectedEntities({ locations, activities });
  }, [naturalLanguage]);

  const updateAgent = (id: string, updates: Partial<AgentData>) => {
    setAgents(prev => prev.map(a => a.id === id ? { ...a, ...updates } : a));
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    setStep(3);
    setFinalPlan(null);
    
    setAgents(prev => prev.map(a => ({ ...a, status: AgentStatus.IDLE, output: [], details: undefined })));

    // STEP 1: PI Agent
    updateAgent('pi', { status: AgentStatus.THINKING, output: ['Parsing natural language...', 'Extracted Locations: ' + (detectedEntities.locations.join(', ') || 'N/A')] });
    await new Promise(r => setTimeout(r, 1200));
    updateAgent('pi', { 
      status: AgentStatus.COMPLETED, 
      output: ['Prioritizing: ' + (detectedEntities.activities.join(', ') || 'Standard Exploration')],
      details: { 'Detected Regions': detectedEntities.locations.length, 'Activity Load': 'Moderate' }
    });

    // STEP 2: BA Agent
    updateAgent('ba', { status: AgentStatus.THINKING, output: ['Calculating daily burn for ' + tripDetails.people + ' pax...'] });
    await new Promise(r => setTimeout(r, 1000));
    updateAgent('ba', { status: AgentStatus.COMPLETED, output: ['Feasible.', 'Allocating surplus to ' + (tripDetails.budget > 100000 ? 'Private Transit' : 'Standard Transport')], details: { 'Daily Cap': '₹' + Math.floor(tripDetails.budget/tripDetails.duration) } });

    // STEP 3: SG Agent (Arrival & Fatigue Aware)
    const arrivalHour = parseInt(tripDetails.arrivalTime.split(':')[0]);
    const isLateArrival = arrivalHour >= 18;
    
    updateAgent('sg', { 
      status: AgentStatus.THINKING, 
      output: [
        'Starting point: ' + (tripDetails.arrivalCity || 'State Hub'),
        'Arrival time: ' + tripDetails.arrivalTime,
        isLateArrival ? 'LATE ARRIVAL detected (Fatigue Risk High).' : 'Daytime arrival. Full scheduling available.'
      ] 
    });
    await new Promise(r => setTimeout(r, 2000));
    
    const route = [tripDetails.arrivalCity || 'Entry Point', ...detectedEntities.locations];
    updateAgent('sg', { 
      status: AgentStatus.COMPLETED, 
      output: [
        'Optimal Sequence: ' + route.join(' → '),
        isLateArrival ? 'Day 1 restricted to local stay & dinner only.' : 'Day 1 includes initial sightseeing.'
      ],
      details: { 'Fatigue Mitigation': isLateArrival ? 'Active' : 'N/A', 'Route Flow': 'Linear' }
    });

    // STEP 4: DR Agent
    updateAgent('dr', { status: AgentStatus.COMPLETED, output: ['Verified availability for sequence ' + route.length + ' hubs.'], details: { 'API Confidence': '92%' } });

    // Build Final Itinerary
    const itinerary: ItineraryDay[] = [];
    for (let i = 1; i <= tripDetails.duration; i++) {
      if (i === 1 && isLateArrival) {
        itinerary.push({
          day: 1,
          title: 'Arrival & Recovery',
          activities: ['Check-in at ' + (tripDetails.arrivalCity || 'Hotel'), 'Rest & Acclimatization', 'Local Dinner'],
          isRestDay: true,
          reasoning: 'Late arrival (8:30 PM+) creates high travel fatigue. Day 1 is kept light to ensure energy for the trip.'
        });
      } else {
        const loc = detectedEntities.locations[i % (detectedEntities.locations.length || 1)] || 'Local Region';
        itinerary.push({
          day: i,
          title: i === 1 ? 'Arrival & Kickoff' : 'Exploring ' + loc,
          activities: [loc + ' Sightseeing', 'Cultural Activity', 'Market Visit'],
          isRestDay: false,
          reasoning: i === 1 ? 'Early arrival allows for immediate exploration.' : 'Optimized to minimize backtracking from ' + tripDetails.arrivalCity + '.'
        });
      }
    }

    setFinalPlan({
      stayType: tripDetails.budget < 5000 ? "Backpacker Hostel" : tripDetails.budget > 200000 ? "Luxury Resort" : "Custom Selected Resorts",
      areas: [tripDetails.arrivalCity, ...detectedEntities.locations],
      feasibilityScore: 92,
      budgetBreakdown: [
        { category: 'Stays', amount: Math.floor(tripDetails.budget * 0.4) },
        { category: 'Transit', amount: Math.floor(tripDetails.budget * 0.3) },
        { category: 'Misc', amount: Math.floor(tripDetails.budget * 0.3) }
      ],
      assumptions: ["Arrival via " + (tripDetails.arrivalCity || "Major Hub")],
      nicheRequirements: [],
      dayWiseItinerary: itinerary,
      routeSequence: route
    });
    setIsGenerating(false);
  };

  const resetPlan = () => {
    setStep(1);
    setFinalPlan(null);
    setNaturalLanguage('');
    setActiveTags([]);
    setDetectedEntities({ locations: [], activities: [] });
    setAgents(prev => prev.map(a => ({ ...a, status: AgentStatus.IDLE, output: [], details: undefined })));
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-slate-50">
      <Header />
      
      <main className="flex-1 flex overflow-hidden">
        <div className="flex-1 overflow-y-auto relative">
          <div className="max-w-4xl mx-auto px-6 py-10 md:py-16 space-y-16">
            
            {/* Step 1: Basic Details */}
            <section className={`transition-all duration-500 ${step > 1 ? 'opacity-30 blur-sm pointer-events-none scale-[0.98]' : ''}`}>
              <div className="flex items-center space-x-4 mb-8">
                <div className="w-10 h-10 rounded-2xl bg-white shadow-lg border border-slate-100 flex items-center justify-center font-black text-blue-600">1</div>
                <h3 className="text-xl font-bold text-slate-800">Trip Scope & Arrival</h3>
              </div>
              
              <div className="bg-white/80 backdrop-blur-sm p-8 rounded-[2rem] shadow-xl border border-white grid grid-cols-1 md:grid-cols-2 gap-8 relative overflow-hidden">
                <div className="space-y-3">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Target State</label>
                  <select 
                    value={tripDetails.state}
                    onChange={(e) => setTripDetails({...tripDetails, state: e.target.value})}
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none"
                  >
                    <option value="">Select State</option>
                    {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>

                <div className="space-y-3">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Arrival City / Entry Point</label>
                  <input 
                    type="text"
                    placeholder="e.g. Kochi, Jaipur, Delhi"
                    value={tripDetails.arrivalCity}
                    onChange={(e) => setTripDetails({...tripDetails, arrivalCity: e.target.value})}
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none"
                  />
                </div>

                <div className="space-y-3">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Arrival Time</label>
                  <input 
                    type="time"
                    value={tripDetails.arrivalTime}
                    onChange={(e) => setTripDetails({...tripDetails, arrivalTime: e.target.value})}
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none"
                  />
                </div>

                <div className="space-y-3">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Duration (Days)</label>
                  <input 
                    type="number"
                    value={tripDetails.duration}
                    onChange={(e) => setTripDetails({...tripDetails, duration: Number(e.target.value)})}
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none"
                  />
                </div>

                <div className="space-y-3 md:col-span-2">
                   <div className="flex items-center justify-between bg-slate-50/50 p-4 rounded-2xl border border-slate-100">
                      <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Travelers</label>
                      <div className="flex items-center space-x-2 bg-slate-200/50 p-1 rounded-xl">
                        {[1, 2, 3, 4, 5, 6].map(n => (
                          <button 
                            key={n}
                            onClick={() => setTripDetails({...tripDetails, people: n})}
                            className={`w-9 h-9 rounded-lg text-xs font-black transition-all ${tripDetails.people === n ? 'bg-white shadow-md text-blue-600 scale-105' : 'text-slate-400 hover:text-slate-600'}`}
                          >
                            {n === 6 ? '6+' : n}
                          </button>
                        ))}
                      </div>
                   </div>
                </div>

                <div className="md:col-span-2 space-y-4">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Total Budget (₹)</label>
                    <span className="text-xl font-black text-blue-600">₹{tripDetails.budget.toLocaleString()}</span>
                  </div>
                  <input 
                    type="range" min="1000" max="1000000" step="1000"
                    value={tripDetails.budget}
                    onChange={(e) => setTripDetails({...tripDetails, budget: Number(e.target.value)})}
                    className="w-full h-3 bg-slate-100 rounded-full appearance-none cursor-pointer accent-blue-600"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 font-bold uppercase tracking-tighter">
                    <span>₹1k</span>
                    <span>₹250k</span>
                    <span>₹500k</span>
                    <span>₹750k</span>
                    <span>₹10 Lakh+</span>
                  </div>
                </div>
              </div>
              
              {step === 1 && (
                <button 
                  onClick={() => setStep(2)}
                  disabled={!tripDetails.state || !tripDetails.arrivalCity}
                  className="mt-8 w-full py-5 bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-black rounded-2xl transition-all shadow-xl disabled:opacity-50"
                >
                  Continue to Requirements
                </button>
              )}
            </section>

            {/* Step 2: Natural Language */}
            <section className={`transition-all duration-500 ${step === 1 ? 'opacity-20 blur-sm pointer-events-none' : step === 3 ? 'opacity-30 grayscale pointer-events-none' : ''}`}>
              <div className="flex items-center space-x-4 mb-8">
                <div className="w-10 h-10 rounded-2xl bg-white shadow-lg border border-slate-100 flex items-center justify-center font-black text-indigo-600">2</div>
                <h3 className="text-xl font-bold text-slate-800">Custom Preferences</h3>
              </div>

              <div className="bg-white p-8 rounded-[2rem] shadow-xl border border-white space-y-8">
                <textarea 
                  placeholder="Tell us what you want to see! e.g. 'I want to visit Munnar and a temple. Arriving late evening, so keep the first day chill. Vegan food preferred...'"
                  className="w-full h-44 p-6 bg-slate-50 border border-slate-200 rounded-3xl outline-none resize-none"
                  value={naturalLanguage}
                  onChange={(e) => setNaturalLanguage(e.target.value)}
                />

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <p className="text-[10px] font-black text-slate-400 uppercase mb-3">Detected Locations</p>
                    <div className="flex flex-wrap gap-2">
                      {detectedEntities.locations.map(loc => (
                        <span key={loc} className="px-3 py-1 bg-white border border-blue-200 text-blue-600 text-xs font-bold rounded-lg">📍 {loc}</span>
                      ))}
                      {detectedEntities.locations.length === 0 && <span className="text-xs text-slate-300 italic">None detected yet...</span>}
                    </div>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <p className="text-[10px] font-black text-slate-400 uppercase mb-3">Detected Activities</p>
                    <div className="flex flex-wrap gap-2">
                      {detectedEntities.activities.map(act => (
                        <span key={act} className="px-3 py-1 bg-white border border-indigo-200 text-indigo-600 text-xs font-bold rounded-lg">⚡ {act}</span>
                      ))}
                      {detectedEntities.activities.length === 0 && <span className="text-xs text-slate-300 italic">No specific activities found...</span>}
                    </div>
                  </div>
                </div>
              </div>

              {step === 2 && (
                <div className="mt-10 flex space-x-6">
                  <button onClick={() => setStep(1)} className="px-8 py-5 bg-white border border-slate-200 text-slate-500 font-bold rounded-2xl">Back</button>
                  <button onClick={handleGenerate} className="flex-1 py-5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-black rounded-2xl shadow-lg">Generate AI Plan</button>
                </div>
              )}
            </section>

            {/* Step 3: Plan */}
            {step === 3 && (
              <section className="animate-in fade-in duration-1000 pb-20">
                {isGenerating ? (
                  <div className="bg-white p-16 rounded-[3rem] shadow-2xl border border-white text-center space-y-8">
                    <div className="w-20 h-20 mx-auto relative border-4 border-slate-100 border-t-blue-600 rounded-full animate-spin"></div>
                    <div>
                      <h4 className="text-xl font-black text-slate-800">Calculating Itinerary...</h4>
                      <p className="text-sm text-slate-500 mt-2">Sequencing {detectedEntities.locations.length + 1} hubs starting from {tripDetails.arrivalCity}.</p>
                    </div>
                  </div>
                ) : (
                  <>
                    {finalPlan && (
                      <div className="space-y-12">
                        <FinalPlan plan={finalPlan} />
                        <StayFoodPlanner itinerary={finalPlan.dayWiseItinerary} />
                      </div>
                    )}
                    <div className="mt-12 flex justify-center">
                      <button 
                        onClick={resetPlan}
                        className="flex items-center space-x-2 text-slate-400 hover:text-blue-600 font-black text-sm transition-all uppercase tracking-widest"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                        <span>Start a New Plan</span>
                      </button>
                    </div>
                  </>
                )}
              </section>
            )}
          </div>
        </div>

        <div className="w-96 lg:w-[450px] shrink-0 h-full hidden md:block border-l border-slate-200">
          <AgentPanel agents={agents} />
        </div>
      </main>
    </div>
  );
};

export default App;
