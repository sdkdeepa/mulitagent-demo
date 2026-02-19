# Multi-Agent Code Review Pipeline

Production-grade code review using sequential agent 
orchestration with context compression.
```

2. **Architecture diagram** (even a simple one)
```
┌─────────────┐
│   Reader    │  GPT-4o-mini: Summarizes code
│   Agent     │  (500 lines → 50 lines)
└──────┬──────┘
       │
┌──────▼──────┐
│  Reviewer   │  Claude Sonnet: Analyzes issues
│   Agent     │  (Semantic code review)
└──────┬──────┘
       │
┌──────▼──────┐
│   Fixer     │  Generates fix suggestions
│   Agent     │  (Human reviews + applies)
└─────────────┘

## Features
- Sequential agent orchestration (not parallel)
- Context compression (Reader → Reviewer)
- Human-in-the-loop architecture
- Model-agnostic (swap Claude/GPT/Gemini/Llama)
- CI/CD integration ready

## Author
Deepa Subramanian  - Google Developer Expert | Engineering Leadership  
Newsletter: [AI Architecture Weekly](https://www.linkedin.com/newsletters/ai-architecture-weekly-7429772103693783041/)
Forum: [AI Platform & Architecture Forum](https://luma.com/calendar/cal-zy6lGe7Aox9CPaF) (starting March 5)