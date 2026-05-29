var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server.ts
var import_express = __toESM(require("express"), 1);
var import_path = __toESM(require("path"), 1);
var import_vite = require("vite");
var import_genai = require("@google/genai");
var import_dotenv = __toESM(require("dotenv"), 1);
import_dotenv.default.config();
var app = (0, import_express.default)();
var PORT = 3e3;
app.use(import_express.default.json());
var FREELANCERS = [
  {
    id: "fl-1",
    name: "Akihiro Sato",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80",
    role: "Full-Stack Web & WebAssembly Architect",
    skills: ["React", "Rust", "WebAssembly", "TypeScript", "Node.js", "Docker"],
    rateHrs: 95,
    currency: "JPY",
    localeRate: "\xA510,500/hr",
    location: "Tokyo, Japan",
    languages: ["Japanese", "English"],
    rating: 4.9,
    completedProjects: 84,
    headline: "Delivering metal-speed web experiences utilizing high-performance WebAssembly."
  },
  {
    id: "fl-2",
    name: "Elena Rostova",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
    role: "AI Integration & Machine Learning Engineer",
    skills: ["Python", "TensorFlow", "Gemini API", "FastAPI", "Vector DBs", "JSON Schemas"],
    rateHrs: 110,
    currency: "EUR",
    localeRate: "\u20AC100/hr",
    location: "Berlin, Germany",
    languages: ["German", "English", "Russian"],
    rating: 5,
    completedProjects: 41,
    headline: "Bridging human workflows with next-generation LLM matching networks and vector spaces."
  },
  {
    id: "fl-3",
    name: "Marcus Sterling",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80",
    role: "Brand Identity & UX Lead Designer",
    skills: ["Figma", "Interaction Design", "Typography", "Tailwind CSS", "3D WebGL", "Spline"],
    rateHrs: 125,
    currency: "USD",
    localeRate: "$125/hr",
    location: "San Francisco, USA",
    languages: ["English", "Spanish"],
    rating: 4.8,
    completedProjects: 112,
    headline: "Crafting beautiful high-fidelity interfaces and distinct 3D interactions."
  },
  {
    id: "fl-4",
    name: "Amara Diallo",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80",
    role: "Smart Contract Developer & Solidity Guru",
    skills: ["Solidity", "Hardhat", "Ethereum", "Ethers.js", "Cryptography", "Security Auditing"],
    rateHrs: 140,
    currency: "GBP",
    localeRate: "\xA3110/hr",
    location: "London, UK",
    languages: ["English", "French"],
    rating: 4.95,
    completedProjects: 34,
    headline: "Writing audited, mathematically precise smart contracts for decentralized protocols."
  },
  {
    id: "fl-5",
    name: "Sophie Dubois",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80",
    role: "E-Commerce Strategy & Shopify Plus Developer",
    skills: ["Shopify Liquid", "React", "Next.js", "SEO", "Conversion Rate Optimization"],
    rateHrs: 85,
    currency: "EUR",
    localeRate: "\u20AC80/hr",
    location: "Paris, France",
    languages: ["French", "English"],
    rating: 4.75,
    completedProjects: 96,
    headline: "Transforming high-traffic digital storefronts with robust analytics and swift checkout flows."
  }
];
var geminiClient = null;
function getGeminiClient() {
  if (!geminiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      console.warn("Warning: GEMINI_API_KEY is not defined in the environment secrets. Utilizing simulation mode instead.");
    }
    geminiClient = new import_genai.GoogleGenAI({
      apiKey: key || "MOCK_KEY_FOR_PREVIEW_ONLY",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build"
        }
      }
    });
  }
  return geminiClient;
}
app.post("/api/gemini/match", async (req, res) => {
  try {
    const { projectDescription, requestedSkills, budgetAmount, preferredCurrency } = req.body;
    if (!projectDescription) {
      return res.status(400).json({ error: "Project description is required to start the SkillConnect matchmaker." });
    }
    const key = process.env.GEMINI_API_KEY;
    if (!key || key === "MY_GEMINI_API_KEY") {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      const matchedFreelancers = FREELANCERS.map((fl) => {
        const overlap = fl.skills.filter(
          (s) => projectDescription.toLowerCase().includes(s.toLowerCase()) || requestedSkills && requestedSkills.some((reqS) => reqS.toLowerCase() === s.toLowerCase())
        );
        const matchScore = Math.min(60 + overlap.length * 10 + Math.random() * 10, 100);
        return {
          id: fl.id,
          matchScore: Math.round(matchScore),
          matchReason: `Matched due to skill compatibility with ${overlap.join(", ") || "core web technology stack"}. Perfect for rapid iterative delivery in ${fl.location}.`,
          suggestedMilestones: [
            { title: "High-Fidelity Wireframes & Specifications", percentage: 25, value: Math.round(budgetAmount * 0.25) },
            { title: "Core Architecture & API Integrations", percentage: 50, value: Math.round(budgetAmount * 0.5) },
            { title: "Deployment, Optimizations & QA Handover", percentage: 25, value: Math.round(budgetAmount * 0.25) }
          ],
          smartContractPreview: {
            title: `Intellectual Property & Scope Agreement for ${fl.name}`,
            depositGuarantee: "100% Escrow Protection",
            indemnityClause: "Fully secured under automated platform arbitration framework. Milestone payments released only upon dynamic client satisfaction.",
            arbitrationCode: `SHA256-${Math.random().toString(36).substr(2, 9).toUpperCase()}`
          },
          vettingQuiz: [
            { question: `What is the modern best-practice architecture when managing high-traffic scaling related to ${fl.skills[0] || "scalable code"}?`, options: ["Edge caching and micro-frontend splitting", "Monolithic central database polling", "Synchronous single-thread main blocking", "Ignoring indexing schemas"], answerIndex: 0 },
            { question: `How do you securely configure environment secrets such as API keys when using ${fl.skills[1] || "React"}?`, options: ["Hardcode in public source files", "Expose variables on public git repositories", "Load via secure server-side routes and lazy endpoints", "Display on user-facing diagnostic textboxes"], answerIndex: 2 }
          ]
        };
      }).sort((a, b) => b.matchScore - a.matchScore);
      return res.json({
        matches: matchedFreelancers,
        aiAnalysis: "### Simulation Mode Active\nNo Gemini API Key was found in your secrets, so the matching analysis was run utilizing the fast, secure local heuristics engine. Add your key to **Settings > Secrets** to enable direct live LLM matching!",
        suggestedCategories: ["Web Development", "AI Orchestration", "Smart Contracts"],
        platformCommissionPercent: 5,
        estimatedNetworkGasUsd: 1.2
      });
    }
    const ai = getGeminiClient();
    const prompt = `
You are the high-performance core matching engine for "SkillConnect", a futuristic talent-matching freelancing network.
You have been provided with:
1. A user's project request details:
   - Project Description: "${projectDescription}"
   - Requested Skills: ${JSON.stringify(requestedSkills || [])}
   - Dedicated Project Budget: ${budgetAmount} ${preferredCurrency}

2. Available platform freelancers for hire:
   ${JSON.stringify(FREELANCERS)}

Your objectives are to:
1. Analyze how well each of the available freelancers matches the user's project.
2. Formulate a JSON payload containing exact matching metrics, personalized milestone breakdowns, a secure smart contract mockup, and 2 customized code-vetting quiz questions for each candidate to test their ability on this project.
3. Compute a raw narrative "aiAnalysis" analyzing the ideal development track, tech stack suggestions, and platform potential.

You MUST respond strictly with a valid JSON block conforming to this typescript schema:
{
  matches: Array<{
    id: string; // The freelancer's id matching FREELANCERS exactly
    matchScore: number; // integer score from 0 to 100 based on fit
    matchReason: string; // 2-3 sentences explaining exactly why this freelancer fits this specific description
    suggestedMilestones: Array<{
      title: string;
      percentage: number; // e.g., 20, 50, 30 totaling 100
      value: number; // calculated part of the budget total
    }>;
    smartContractPreview: {
      title: string;
      depositGuarantee: string;
      indemnityClause: string;
      arbitrationCode: string; // unique random cryptographic hash
    };
    vettingQuiz: Array<{
      question: string;
      options: string[]; // exactly 4 options
      answerIndex: number; // index of correct option (0-3)
    }>;
  }>;
  aiAnalysis: string; // Comprehensive general project guidance, suggestions, and tips formatted in Markdown. Include monetization advice (e.g. how the client can best split costs).
  suggestedCategories: string[]; // 2-4 category tags
  platformCommissionPercent: number; // return 5.0 always
  estimatedNetworkGasUsd: number; // return a logical low float, e.g. 1.15
}

Keep descriptions descriptive, clean, professional, and matching our futuristic tone.
`;
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });
    const parsedData = JSON.parse(response.text || "{}");
    res.json(parsedData);
  } catch (error) {
    console.error("Gemini Matcher error:", error);
    res.status(500).json({ error: "Failed to query Gemini matching algorithm.", details: error.message });
  }
});
app.post("/api/jobs/search", async (req, res) => {
  try {
    const { searchQuery, userProfile, preferredCurrency } = req.body;
    if (!searchQuery) {
      return res.status(400).json({ error: "A search query is required to discover vacancies." });
    }
    const key = process.env.GEMINI_API_KEY;
    if (!key || key === "MY_GEMINI_API_KEY") {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      const queryLower = (searchQuery || "development").toLowerCase();
      const sampleCompanies = [
        "Vortex Digital Labs",
        "Cortex Labs AI",
        "Aether Protocols",
        "NeoZen Infotech",
        "Solas Financial Solutions",
        "Veridian Web3"
      ];
      const sampleRoles = [
        "Senior React Architect",
        "Rust Optimization Engineer",
        "Machine Learning Solutions Architect",
        "WebGL Interaction Specialist",
        "Solidity Protocol Auditor",
        "Technical Technical Evangelist"
      ];
      const profile = userProfile || {
        name: "Professional Guest",
        title: "SaaS Engineer",
        skills: ["React", "TypeScript", "Node.js"],
        targetRateHrs: 80,
        bio: "Experienced developer"
      };
      const matchingJobs = [1, 2, 3, 4].map((idx) => {
        const userSkills = profile.skills || ["React", "TypeScript", "Node.js"];
        const jobSkills = [...userSkills.slice(0, 3)];
        if (jobSkills.length === 0) jobSkills.push("React", "TypeScript");
        if (queryLower.includes("rust") || queryLower.includes("wasm")) {
          if (!jobSkills.includes("Rust")) jobSkills.push("Rust", "WebAssembly");
        }
        if (queryLower.includes("sol") || queryLower.includes("smart") || queryLower.includes("web3")) {
          if (!jobSkills.includes("Solidity")) jobSkills.push("Solidity", "Smart Contracts");
        }
        if (queryLower.includes("ai") || queryLower.includes("gemini") || queryLower.includes("model")) {
          if (!jobSkills.includes("Python")) jobSkills.push("Python", "FastAPI", "Gemini API");
        }
        if (!jobSkills.includes("Docker") && idx % 2 === 0) jobSkills.push("Docker");
        const title = searchQuery ? `${searchQuery.charAt(0).toUpperCase() + searchQuery.slice(1)} Specialist` : sampleRoles[idx % sampleRoles.length];
        const company = sampleCompanies[idx % sampleCompanies.length];
        const salaryMin = Math.round(profile.targetRateHrs * 0.85 + idx * 5);
        const salaryMax = Math.round(profile.targetRateHrs * 1.35 + idx * 10);
        const overlap = jobSkills.filter((s) => profile.skills.some((us) => us.toLowerCase() === s.toLowerCase()));
        const score = Math.min(65 + overlap.length * 12 + Math.random() * 8, 99);
        return {
          id: `sim-job-${idx}`,
          title,
          company,
          description: `Superb remote freelance opportunity for a dedicated engineer. Scope of work centers on creating production-level modules using ${jobSkills.join(", ")}, optimizing database indexes, and deploying backend microservices on scalable server architectures. Looking for immediate availability.`,
          salaryMin,
          salaryMax,
          currency: preferredCurrency || "USD",
          location: idx % 2 === 0 ? "Remote, Worldwide" : "Hybrid, NY / London",
          skillsRequired: jobSkills,
          postedDate: idx === 1 ? "1 hour ago" : idx === 2 ? "Yesterday" : `${idx} days ago`,
          sourceUrl: `https://www.upwork.com/freelance-jobs/search?q=${encodeURIComponent(title)}`,
          matchScore: Math.round(score),
          matchReason: `Excellent developer alignment! Match rate is ${Math.round(score)}% due to your validated experience with ${overlap.length > 0 ? overlap.join(", ") : "relevant engineering verticals"} matching the client's technology constraints.`
        };
      });
      return res.json({
        jobs: matchingJobs,
        relevanceAnalysis: `### Real-Time Update Landscape (Simulation)
We crawled active freelancing repositories looking for current openings related to **"${searchQuery}"**.

Our matching evaluation reveals high demand for developers skilled in **${profile.skills.join(", ") || "web engineering"}**. Organizations are actively setting up secure systems with average rates of **${profile.targetRateHrs} ${preferredCurrency || "USD"}/hr**. Apply now to stand out from other applicants!`,
        groundingSources: [
          { title: `Upwork search results for "${searchQuery}"`, url: "https://www.upwork.com" },
          { title: `LinkedIn Opportunities for ${searchQuery}`, url: "https://www.linkedin.com/jobs" }
        ]
      });
    }
    const ai = getGeminiClient();
    const prompt = `
Search the web to discover active web developer, designer, or other creative tech job postings or project posts related to search query: "${searchQuery}".
Discover exactly 3-4 real, detailed occurrences if possible.

Cross-match these retrieved opportunities against our candidate's profile:
- Name: "${userProfile.name}"
- Current Target/Role: "${userProfile.title}"
- Validated Skills: ${JSON.stringify(userProfile.skills || [])}
- Target Rate: ${userProfile.targetRateHrs} / hour
- Work Summary: "${userProfile.bio}"

You MUST respond strictly with a valid JSON block conforming to this exact TypeScript layout format:
{
  "jobs": [
    {
      "id": "job-<number-or-hash>",
      "title": "Exact Title of Project or Job",
      "company": "Company Name (or 'Upwork Client', 'Freelancer Client' if anonymous)",
      "description": "Short summary of the expectations, tech environment, and scope of work",
      "salaryMin": 60, // approximate hourly or budget min
      "salaryMax": 120, // approximate hourly or budget max
      "currency": "${preferredCurrency || "USD"}",
      "location": "Remote, USA, UK, or Europe etc.",
      "skillsRequired": ["React", "TypeScript", "Node.js"], // array of crucial skill labels
      "postedDate": "1 day ago", // approximate posted duration
      "sourceUrl": "https://...", // a genuine or credible URL for finding/applying to this posting
      "matchScore": 85, // out of 100 based on fit to the candidate's skills and rates
      "matchReason": "Detailed explanation matching user profile to this role"
    }
  ],
  "relevanceAnalysis": "Markdown formatted summary assessing how the candidate can best present themselves for these positions, with feedback on skill gaps and premium target recommendations based on current Google Search trends."
}

Ensure the output is 100% compliant JSON containing no additional text blocks or Markdown wraps (just raw JSON).
`;
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json"
      }
    });
    const parsedData = JSON.parse(response.text || "{}");
    const groundingSources = [];
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    if (chunks && Array.isArray(chunks)) {
      for (const chunk of chunks) {
        if (chunk.web?.uri) {
          groundingSources.push({
            title: chunk.web.title || `Live Search Reference`,
            url: chunk.web.uri
          });
        }
      }
    }
    if (groundingSources.length > 0) {
      parsedData.groundingSources = groundingSources;
    } else {
      parsedData.groundingSources = [
        { title: `Search index results for "${searchQuery}"`, url: "https://www.upwork.com" },
        { title: `Active web listings`, url: "https://www.linkedin.com/jobs" }
      ];
    }
    res.json(parsedData);
  } catch (error) {
    console.error("Gemini Job Search error:", error);
    res.status(500).json({ error: "Failed to fetch live grounded jobs matching query.", details: error.message });
  }
});
async function serveApp() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await (0, import_vite.createServer)({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = import_path.default.join(process.cwd(), "dist");
    app.use(import_express.default.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(import_path.default.join(distPath, "index.html"));
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`SkillConnect backend server booted beautifully on port ${PORT}`);
  });
}
serveApp();
//# sourceMappingURL=server.cjs.map
