# DiseaseAtlas

Interactive biotechnology platform that connects the history of disease with pathogens, treatments, vaccines and modern research.
React + TypeScript + Tailwind CSS + Recharts + Lucide + React Router. All data is local demo data.

## Run in VS Code

1. Install Node.js 18 or newer (https://nodejs.org).
2. Open this folder in VS Code (File > Open Folder).
3. Open the terminal (Ctrl + `) and run:

```bash
npm install
npm run dev
```

4. Open the address shown (usually http://localhost:5173).

Other commands: `npm run build` (production build), `npm run preview`, `npm run typecheck`.

## Folder structure

```
src/
  types.ts                 shared data types
  data/                    DEMO DATA (diseases, timeline, outbreaks, therapies, pathogens, research)
  services/
    dataService.ts         the only place pages read data from -> swap for a real API/database
    assistant.ts           mock AI assistant -> swap for a RAG backend
  context/AppContext.tsx   theme, saved items, settings, toasts (persisted in localStorage)
  hooks/                   useLoading (skeletons), useChartTheme
  components/
    ui/                    Card, Badge, Button, Modal, Drawer, Tabs, DataTable, Skeleton, EmptyState...
    layout/                Sidebar, Topbar, AppLayout (responsive, bottom nav on mobile)
    visuals/               DnaHelix, MolecularBackdrop, WorldMap, FlowChain, StatCard
  pages/                   Landing, Dashboard, DiseaseExplorer, DiseaseDetail, Timeline, Outbreaks,
                           Treatments, Pathogens, Biotechnology, Research, AIAssistant, Compare,
                           Saved, Settings, Help, Search
```

## Replacing demo data with a real backend

- Edit `src/services/dataService.ts`. Each `getX()` returns local arrays today; make them `fetch` calls
  (and async, e.g. with TanStack Query) without changing the types in `src/types.ts`.
- Edit `askAssistant()` in `src/services/assistant.ts` to call your RAG endpoint. It must return
  `{ text, sources[], followUps[] }`, which is what the chat UI and the source panel already render.

## Data honesty

Records carry a confidence label: `Documented`, `Historical estimate` or `Data requires verification`.
Dashboard statistics are sample values. Verify every date, figure and attribution against primary sources
before citing; the references listed per disease are starting points, not a substitute for checking.

## Notes

- UI primitives in `components/ui` follow shadcn/ui conventions but are hand-written, so no CLI setup is needed.
- Fonts (Bricolage Grotesque, IBM Plex Sans) load from Google Fonts; the app falls back to system fonts offline.
- Press Ctrl/Cmd + K to focus global search.
