import { GoogleGenAI, Schema, Type } from "@google/genai";

// --- Constants & Types (Inlined for Robustness) ---
// This ensures that even if file imports fail on static deploy, the app logic remains intact.

enum Gender {
  Male = "男",
  Female = "女",
  Other = "其他"
}

enum FortuneTopic {
  General = "整體運勢",
  Love = "愛情桃花",
  Career = "事業工作",
  Wealth = "財運投資",
  Health = "健康平安"
}

interface UserProfile {
  name: string;
  birthDate: string;
  birthTime: string;
  gender: Gender;
  topic: FortuneTopic;
  specificQuestion?: string;
}

interface FortuneResponse {
  overall_luck: string;
  score: number;
  poem: string;
  analysis: string;
  advice: string;
  lucky_elements: { label: string; value: string }[];
}

const GENDER_OPTIONS = [
  { value: Gender.Male, label: "男" },
  { value: Gender.Female, label: "女" },
  { value: Gender.Other, label: "其他" },
];

const TOPIC_OPTIONS = [
  { value: FortuneTopic.General, label: "整體運勢 (General Luck)", icon: "🌟" },
  { value: FortuneTopic.Love, label: "愛情桃花 (Love & Relationships)", icon: "💕" },
  { value: FortuneTopic.Career, label: "事業工作 (Career & Job)", icon: "💼" },
  { value: FortuneTopic.Wealth, label: "財運投資 (Wealth & Money)", icon: "💰" },
  { value: FortuneTopic.Health, label: "健康平安 (Health & Wellness)", icon: "🌿" },
];

const LOADING_MESSAGES = [
  "觀星象...",
  "排八字...",
  "卜卦中...",
  "感應天機...",
  "解析命盤...",
];

// --- Safe API Key Configuration ---
// Fix: Safely access API key to prevent "ReferenceError: process is not defined" in browser
const getApiKey = () => {
  try {
    // Attempt to access process.env (Node/Webpack/Parcel style)
    if (typeof process !== "undefined" && process.env) {
      return process.env.API_KEY || "";
    }
    // Attempt to access import.meta.env (Vite style)
    // @ts-ignore
    if (typeof import.meta !== "undefined" && import.meta.env) {
      // @ts-ignore
      return import.meta.env.VITE_API_KEY || import.meta.env.API_KEY || "";
    }
  } catch (e) {
    console.warn("Could not determine API Key environment.", e);
  }
  return "";
};

const apiKey = getApiKey();
const ai = new GoogleGenAI({ apiKey });

const fortuneSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    overall_luck: { type: Type.STRING },
    score: { type: Type.INTEGER },
    poem: { type: Type.STRING },
    analysis: { type: Type.STRING },
    advice: { type: Type.STRING },
    lucky_elements: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          label: { type: Type.STRING },
          value: { type: Type.STRING }
        }
      }
    }
  },
  required: ["overall_luck", "score", "poem", "analysis", "advice", "lucky_elements"],
};

// --- Main Application Logic ---

// Wrap in event listener to ensure DOM is fully loaded before execution
document.addEventListener('DOMContentLoaded', () => {
  console.log("App initializing...");

  // DOM Elements
  const formView = document.getElementById('form-view');
  const loadingView = document.getElementById('loading-view');
  const resultView = document.getElementById('result-view');
  const fortuneForm = document.getElementById('fortune-form') as HTMLFormElement;
  const loadingTextEl = document.getElementById('loading-text');
  const genderContainer = document.getElementById('gender-container');
  const topicContainer = document.getElementById('topic-container');
  const inputGender = document.getElementById('input-gender') as HTMLInputElement;
  const inputTopic = document.getElementById('input-topic') as HTMLInputElement;

  if (!genderContainer || !topicContainer || !fortuneForm) {
    console.error("Critical DOM elements missing");
    return;
  }

  // --- Initialization ---

  // Render Gender Options
  genderContainer.innerHTML = ''; // Clear existing (if any)
  GENDER_OPTIONS.forEach(opt => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `py-2 px-4 rounded-lg border transition-all bg-slate-800/50 border-slate-700 text-slate-400 hover:border-indigo-500/50`;
    btn.textContent = opt.label;
    btn.onclick = () => {
      if (inputGender) inputGender.value = opt.value;
      updateGenderSelection(opt.value);
    };
    genderContainer.appendChild(btn);
  });
  // Set default gender
  updateGenderSelection(GENDER_OPTIONS[0].value);
  if (inputGender) inputGender.value = GENDER_OPTIONS[0].value;

  function updateGenderSelection(value: string) {
    if (!genderContainer) return;
    Array.from(genderContainer.children).forEach((child: any) => {
      if(child.textContent === GENDER_OPTIONS.find(g => g.value === value)?.label) {
        child.className = 'py-2 px-4 rounded-lg border transition-all bg-indigo-600 border-indigo-400 text-white shadow-[0_0_10px_rgba(79,70,229,0.4)]';
      } else {
        child.className = 'py-2 px-4 rounded-lg border transition-all bg-slate-800/50 border-slate-700 text-slate-400 hover:border-indigo-500/50';
      }
    });
  }

  // Render Topic Options
  topicContainer.innerHTML = '';
  TOPIC_OPTIONS.forEach(opt => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `flex items-center p-3 rounded-lg border text-left transition-all w-full bg-slate-800/30 border-slate-700 text-slate-400 hover:bg-slate-800 hover:border-indigo-500/30`;
    btn.innerHTML = `<span class="text-xl mr-3">${opt.icon}</span><span>${opt.label}</span>`;
    btn.onclick = () => {
      if (inputTopic) inputTopic.value = opt.value;
      updateTopicSelection(opt.value);
    };
    topicContainer.appendChild(btn);
  });
  // Set default topic
  setTimeout(() => updateTopicSelection(TOPIC_OPTIONS[0].value), 0);
  if (inputTopic) inputTopic.value = TOPIC_OPTIONS[0].value;

  function updateTopicSelection(value: string) {
    if (!topicContainer) return;
    Array.from(topicContainer.children).forEach((child: any) => {
      if(child.innerHTML.includes(TOPIC_OPTIONS.find(t => t.value === value)?.label || '')) {
          child.classList.add('radio-checked');
          child.classList.remove('bg-slate-800/30', 'border-slate-700', 'text-slate-400');
      } else {
          child.classList.remove('radio-checked');
          child.classList.add('bg-slate-800/30', 'border-slate-700', 'text-slate-400');
      }
    });
  }


  // --- Event Handlers ---

  fortuneForm.addEventListener('submit', async (e) => {
    e.preventDefault(); // CRITICAL: Prevents page reload

    if (!apiKey) {
      alert("未檢測到 API Key，請檢查您的部署設定 (process.env.API_KEY)。");
      return;
    }
    
    const profile: UserProfile = {
      name: (document.getElementById('input-name') as HTMLInputElement).value,
      birthDate: (document.getElementById('input-date') as HTMLInputElement).value,
      birthTime: (document.getElementById('input-time') as HTMLInputElement).value,
      gender: inputGender.value as any,
      topic: inputTopic.value as any,
      specificQuestion: (document.getElementById('input-question') as HTMLInputElement).value,
    };

    // Switch View
    formView?.classList.add('hidden');
    loadingView?.classList.remove('hidden');

    // Loading Animation
    let msgIdx = 0;
    const interval = setInterval(() => {
      if (loadingTextEl) {
        msgIdx = (msgIdx + 1) % LOADING_MESSAGES.length;
        loadingTextEl.textContent = LOADING_MESSAGES[msgIdx];
      }
    }, 1500);

    try {
      const response = await generateFortune(profile);
      renderResult(response);
      loadingView?.classList.add('hidden');
      resultView?.classList.remove('hidden');
    } catch (err) {
      console.error(err);
      alert('算命過程發生錯誤，請稍後再試。');
      formView?.classList.remove('hidden');
      loadingView?.classList.add('hidden');
    } finally {
      clearInterval(interval);
    }
  });

  document.getElementById('btn-reset')?.addEventListener('click', () => {
    resultView?.classList.add('hidden');
    formView?.classList.remove('hidden');
  });

}); // End DOMContentLoaded


// --- API Logic ---

async function generateFortune(profile: UserProfile): Promise<FortuneResponse> {
  const modelId = "gemini-2.5-flash";
  const prompt = `
    請扮演一位精通紫微斗數、八字與現代心理學的算命大師。
    
    使用者資料:
    姓名: ${profile.name}
    性別: ${profile.gender}
    出生日期: ${profile.birthDate}
    出生時間: ${profile.birthTime || "未知"}
    
    想詢問的主題: ${profile.topic}
    ${profile.specificQuestion ? `具體問題: ${profile.specificQuestion}` : ""}
    
    請根據上述資料進行推算，並提供詳細的運勢分析。語氣應該神秘、充滿智慧，但同時給予溫暖的鼓勵。
    請使用繁體中文 (Traditional Chinese) 回答。
  `;

  const response = await ai.models.generateContent({
    model: modelId,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: fortuneSchema,
      temperature: 0.7,
    },
  });

  if (response.text) {
    return JSON.parse(response.text) as FortuneResponse;
  }
  throw new Error("No response text");
}

// --- Render Logic ---

function renderResult(data: FortuneResponse) {
  const setText = (id: string, text: string) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  setText('result-luck', data.overall_luck);
  setText('result-score', data.score.toString());
  setText('result-poem', data.poem);
  setText('result-analysis', data.analysis);
  setText('result-advice', data.advice);

  const elementsContainer = document.getElementById('result-elements');
  if (elementsContainer) {
    elementsContainer.innerHTML = '';
    data.lucky_elements.forEach(item => {
      const div = document.createElement('div');
      div.className = "bg-slate-900/60 border border-slate-700 rounded-xl p-4 text-center";
      div.innerHTML = `
        <div class="text-xs text-indigo-400 uppercase tracking-wider mb-1">${item.label}</div>
        <div class="text-lg font-medium text-amber-100">${item.value}</div>
      `;
      elementsContainer.appendChild(div);
    });
  }
}
