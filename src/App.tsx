import { ArrowDown, Check, ChevronRight } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type { AudienceFocus } from './components/ActivityRunner';
import { Header } from './components/Header';
import { ProgressOverview } from './components/ProgressOverview';
import { ToolDetailView } from './components/ToolDetailView';
import {
  CATEGORY_LABELS,
  EDUCATIONAL_TOOLS,
  type ToolCategory,
} from './data/toolsData';

const HERO_IMAGE_PATH = '/src/assets/images/hero_education_studio_1798570097892.jpg';
const STORAGE_KEY = 'uyzu_classroom_progress_v1';

type CategoryFilter = 'all' | ToolCategory;

function loadSavedProgress(): Record<string, number[]> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (parsed && typeof parsed === 'object') {
      return parsed as Record<string, number[]>;
    }
    return {};
  } catch {
    return {};
  }
}

export default function App() {
  const [selectedToolId, setSelectedToolId] = useState<string>(EDUCATIONAL_TOOLS[0].id);
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [audienceFocus, setAudienceFocus] = useState<AudienceFocus>('both');
  const [progressMap, setProgressMap] = useState<Record<string, number[]>>(() =>
    loadSavedProgress()
  );
  const [heroImgError, setHeroImgError] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progressMap));
    } catch {
      // Ignore storage write issues in restricted environments
    }
  }, [progressMap]);

  const filteredTools = useMemo(() => {
    if (categoryFilter === 'all') return EDUCATIONAL_TOOLS;
    return EDUCATIONAL_TOOLS.filter((tool) => tool.category === categoryFilter);
  }, [categoryFilter]);

  // Keep selected tool in sync if current category hides it
  useEffect(() => {
    if (!filteredTools.some((t) => t.id === selectedToolId) && filteredTools.length > 0) {
      setSelectedToolId(filteredTools[0].id);
    }
  }, [filteredTools, selectedToolId]);

  const selectedTool = useMemo(
    () =>
      EDUCATIONAL_TOOLS.find((t) => t.id === selectedToolId) ?? EDUCATIONAL_TOOLS[0],
    [selectedToolId]
  );

  const currentIndex = EDUCATIONAL_TOOLS.findIndex((t) => t.id === selectedTool.id);
  const prevTool = currentIndex > 0 ? EDUCATIONAL_TOOLS[currentIndex - 1] : undefined;
  const nextTool =
    currentIndex < EDUCATIONAL_TOOLS.length - 1
      ? EDUCATIONAL_TOOLS[currentIndex + 1]
      : undefined;

  const totalSteps = useMemo(
    () => EDUCATIONAL_TOOLS.reduce((sum, t) => sum + t.activity.steps.length, 0),
    []
  );

  const completedActivitiesCount = useMemo(
    () =>
      EDUCATIONAL_TOOLS.filter(
        (t) => (progressMap[t.id]?.length ?? 0) === t.activity.steps.length
      ).length,
    [progressMap]
  );

  const handleToggleStepComplete = (toolId: string, stepNumber: number) => {
    setProgressMap((prev) => {
      const existing = prev[toolId] ?? [];
      const updated = existing.includes(stepNumber)
        ? existing.filter((s) => s !== stepNumber)
        : [...existing, stepNumber].sort((a, b) => a - b);
      return { ...prev, [toolId]: updated };
    });
  };

  const handleResetToolProgress = (toolId: string) => {
    setProgressMap((prev) => {
      const next = { ...prev };
      delete next[toolId];
      return next;
    });
  };

  const handleResetAllProgress = () => {
    setProgressMap({});
  };

  const handleSelectToolAndScroll = (toolId: string, targetSection: 'uygulamalar' | 'etkinlik' = 'uygulamalar') => {
    const targetTool = EDUCATIONAL_TOOLS.find((t) => t.id === toolId);
    if (targetTool && categoryFilter !== 'all' && targetTool.category !== categoryFilter) {
      setCategoryFilter('all');
    }
    setSelectedToolId(toolId);
    window.requestAnimationFrame(() => {
      const el = document.getElementById(targetSection);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const handleStartActivity = () => {
    const el = document.getElementById('etkinlik');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const categoryKeys: CategoryFilter[] = ['all', 'yapay-zeka', 'gorsel-medya', 'kodlama'];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Header onStartActivity={handleStartActivity} />

      <main className="flex-1">
        {/* Hero Section */}
        <section
          id="genel-bakis"
          aria-labelledby="hero-title"
          className="scroll-mt-20 pt-10 pb-12 sm:pt-14 sm:pb-16 bg-[#FFFFFF] border-b border-[#E2E8F0]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              {/* Left Content Column */}
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-xs sm:text-sm font-medium text-[#475569] mb-4">
                  <span>Öğrenciler ve Öğretmenler İçin</span>
                  <span className="mx-2 text-[#E2E8F0]" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[#1D4ED8]">12 Temel Uygulama</span>
                  <span className="mx-2 text-[#E2E8F0]" aria-hidden="true">
                    ·
                  </span>
                  <span>Adım Adım Sınıf Rehberi</span>
                </p>

                <h1
                  id="hero-title"
                  className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#0F172A] tracking-tight leading-[1.15] mb-5"
                >
                  Üretken Yapay Zeka Uygulamaları
                </h1>

                <p className="text-base sm:text-lg text-[#475569] leading-relaxed mb-8 max-w-xl">
                  Eğitimde öne çıkan 12 yapay zeka, görselleştirme ve yazılım aracının temel özelliklerini, derslerde nasıl kullanıldığını ve sınıfta doğrudan uygulanabilir adım adım etkinliklerini sade bir düzende keşfedin.
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href="#uygulamalar"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#FFFFFF] bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                  >
                    Uygulamaları İncele
                    <ArrowDown className="w-4 h-4" />
                  </a>

                  <button
                    type="button"
                    onClick={handleStartActivity}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#0F172A] hover:text-[#1D4ED8] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] rounded-lg"
                  >
                    Sınıf Etkinliğine Geç
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Right Visual Column */}
              <div className="lg:col-span-6">
                <div className="h-full min-h-[240px] sm:min-h-[300px] rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] overflow-hidden flex items-center justify-center">
                  {!heroImgError ? (
                    <img
                      src={HERO_IMAGE_PATH}
                      alt="Öğretmen ve öğrencilerin dijital çalışma ortamında birlikte üretken yapay zeka ve akış şemaları üzerine çalıştığı sade sınıf illüstrasyonu"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgError(true)}
                      className="w-full h-full object-cover lg:h-full"
                    />
                  ) : (
                    <div className="p-8 text-center space-y-2">
                      <p className="font-mono text-xs text-[#1D4ED8]">
                        12 Uygulama · 60 Adım
                      </p>
                      <p className="text-base font-semibold text-[#0F172A]">
                        Öğretmen ve Öğrenci Sınıf Rehberi
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* 4-Column Summary Strip Below Hero Split */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-10 mt-10 border-t border-[#E2E8F0]">
              <div>
                <p className="font-mono tabular-nums text-2xl font-bold text-[#0F172A]">
                  12
                </p>
                <p className="text-sm font-medium text-[#0F172A] mt-0.5">
                  Yapay Zeka ve Yazılım Bölümü
                </p>
                <p className="text-xs text-[#475569] mt-0.5">
                  Antigravity’den Terminal’e eksiksiz rehber
                </p>
              </div>

              <div>
                <p className="font-mono tabular-nums text-2xl font-bold text-[#0F172A]">
                  {totalSteps}
                </p>
                <p className="text-sm font-medium text-[#0F172A] mt-0.5">
                  Adım Adım Uygulama Görevi
                </p>
                <p className="text-xs text-[#475569] mt-0.5">
                  Her bölüm için 5 adımlı sınıf içi akış
                </p>
              </div>

              <div>
                <p className="font-mono tabular-nums text-2xl font-bold text-[#1D4ED8]">
                  2 Odak
                </p>
                <p className="text-sm font-medium text-[#0F172A] mt-0.5">
                  Öğretmen ve Öğrenci Rehberi
                </p>
                <p className="text-xs text-[#475569] mt-0.5">
                  Tek tıkla bakış açısına göre sadeleştirme
                </p>
              </div>

              <div>
                <p className="font-mono tabular-nums text-2xl font-bold text-[#0F766E]">
                  {completedActivitiesCount} / 12
                </p>
                <p className="text-sm font-medium text-[#0F172A] mt-0.5">
                  Tamamlanan Sınıf Etkinliği
                </p>
                <p className="text-xs text-[#475569] mt-0.5">
                  İlerlemeniz bu cihazda otomatik saklanır
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Main 12-Application Learning Workspace */}
        <section
          id="uygulamalar"
          aria-labelledby="workspace-heading"
          className="scroll-mt-20 py-12 sm:py-16"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Workspace Heading & Filters */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
              <div>
                <h2
                  id="workspace-heading"
                  className="text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight mb-2"
                >
                  Uygulama Bölümleri
                </h2>
                <p className="text-sm text-[#475569]">
                  Soldaki listeden bir bölüm seçerek özelliklerini, eğitimde kullanımını ve sınıf etkinliğini inceleyin.
                </p>
              </div>

              {/* Audience Focus Toggle */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <span className="text-xs font-medium text-[#475569] whitespace-nowrap">
                  Bakış Açısı:
                </span>
                <div
                  role="group"
                  aria-label="Hedef kitle odağı"
                  className="inline-flex items-center p-1 bg-[#FFFFFF] border border-[#E2E8F0] rounded-lg"
                >
                  {(
                    [
                      { id: 'both', label: 'Öğretmen ve Öğrenci' },
                      { id: 'teacher', label: 'Öğretmen' },
                      { id: 'student', label: 'Öğrenci' },
                    ] as const
                  ).map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setAudienceFocus(option.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        audienceFocus === option.id
                          ? 'bg-[#0F172A] text-[#FFFFFF]'
                          : 'text-[#475569] hover:text-[#0F172A]'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Category Segmented Filter */}
            <div
              role="group"
              aria-label="Kategori filtresi"
              className="flex flex-wrap items-center gap-2 pb-6 mb-8 border-b border-[#E2E8F0]"
            >
              {categoryKeys.map((cat) => {
                const count =
                  cat === 'all'
                    ? EDUCATIONAL_TOOLS.length
                    : EDUCATIONAL_TOOLS.filter((t) => t.category === cat).length;
                const active = categoryFilter === cat;

                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter(cat)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#1D4ED8] border-[#1D4ED8] text-[#FFFFFF]'
                        : 'bg-[#FFFFFF] border-[#E2E8F0] text-[#475569] hover:text-[#0F172A] hover:border-[#0F172A]/30'
                    }`}
                  >
                    {CATEGORY_LABELS[cat]}{' '}
                    <span
                      className={`font-mono tabular-nums ml-1 ${
                        active ? 'text-[#FFFFFF]/80' : 'text-[#475569]'
                      }`}
                    >
                      ({count})
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Mobile Tool Selector */}
            <div className="lg:hidden mb-6">
              <label
                htmlFor="mobile-tool-select"
                className="block text-xs font-medium text-[#475569] mb-2"
              >
                İncelenecek Uygulamayı Seçin
              </label>
              <select
                id="mobile-tool-select"
                value={selectedTool.id}
                onChange={(e) => setSelectedToolId(e.target.value)}
                className="w-full h-11 px-3.5 text-sm font-medium text-[#0F172A] bg-[#FFFFFF] border border-[#E2E8F0] rounded-lg focus:outline-2 focus:outline-[#1D4ED8]"
              >
                {filteredTools.map((tool) => {
                  const done = progressMap[tool.id]?.length ?? 0;
                  return (
                    <option key={tool.id} value={tool.id}>
                      {tool.order}. {tool.name} ({done}/{tool.activity.steps.length} Adım)
                    </option>
                  );
                })}
              </select>
            </div>

            {/* 2-Column Workspace Layout: Left 12-Tool Index + Right Detailed Guide & Activity Runner */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Sidebar Navigation (Desktop) */}
              <aside
                aria-label="Uygulama listesi"
                className="hidden lg:block lg:col-span-4 xl:col-span-3 sticky top-24"
              >
                <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-xl overflow-hidden">
                  <div className="px-4 py-3 border-b border-[#E2E8F0] bg-[#F8FAFC]">
                    <p className="text-xs font-semibold text-[#475569]">
                      Bölümler ({filteredTools.length})
                    </p>
                  </div>
                  <nav className="divide-y divide-[#E2E8F0]">
                    {filteredTools.map((tool) => {
                      const isSelected = tool.id === selectedTool.id;
                      const doneCount = progressMap[tool.id]?.length ?? 0;
                      const stepCount = tool.activity.steps.length;
                      const isCompleted = doneCount === stepCount;

                      return (
                        <button
                          key={tool.id}
                          type="button"
                          onClick={() => setSelectedToolId(tool.id)}
                          aria-current={isSelected ? 'page' : undefined}
                          className={`w-full px-4 py-3 text-left flex items-center justify-between gap-3 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1D4ED8] ${
                            isSelected
                              ? 'bg-[#1D4ED8] text-[#FFFFFF]'
                              : 'bg-[#FFFFFF] text-[#0F172A] hover:bg-[#F8FAFC]'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span
                                className={`font-mono tabular-nums text-xs ${
                                  isSelected ? 'text-[#FFFFFF]/80' : 'text-[#475569]'
                                }`}
                              >
                                {tool.order}
                              </span>
                              <span className="text-sm font-semibold truncate">
                                {tool.name}
                              </span>
                            </div>
                          </div>

                          <span
                            className={`inline-flex items-center gap-1 font-mono tabular-nums text-xs shrink-0 ${
                              isSelected
                                ? 'text-[#FFFFFF]/90'
                                : isCompleted
                                  ? 'text-[#0F766E] font-medium'
                                  : 'text-[#475569]'
                            }`}
                          >
                            {isCompleted && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                            {doneCount}/{stepCount}
                          </span>
                        </button>
                      );
                    })}
                  </nav>
                </div>
              </aside>

              {/* Right Main Detail Stage */}
              <div className="lg:col-span-8 xl:col-span-9 min-w-0">
                <ToolDetailView
                  tool={selectedTool}
                  audienceFocus={audienceFocus}
                  completedSteps={progressMap[selectedTool.id] ?? []}
                  onToggleStepComplete={handleToggleStepComplete}
                  onResetToolProgress={handleResetToolProgress}
                  prevTool={prevTool}
                  nextTool={nextTool}
                  onSelectTool={(id) => handleSelectToolAndScroll(id, 'uygulamalar')}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Full 12-Tool Progress Overview Matrix */}
        <ProgressOverview
          tools={EDUCATIONAL_TOOLS}
          selectedToolId={selectedTool.id}
          progressMap={progressMap}
          onSelectTool={(id) => handleSelectToolAndScroll(id, 'uygulamalar')}
          onResetAllProgress={handleResetAllProgress}
        />
      </main>

      {/* Clean Minimal Footer */}
      <footer className="bg-[#FFFFFF] border-t border-[#E2E8F0] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#475569]">
          <div>
            <p className="font-semibold text-[#0F172A]">
              Üretken Yapay Zeka Uygulamaları
            </p>
            <p className="mt-1">
              Öğrenciler ve öğretmenler için sadeleştirilmiş sınıf içi uygulama rehberi.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a href="#genel-bakis" className="hover:text-[#0F172A] transition-colors">
              Genel Bakış
            </a>
            <a href="#uygulamalar" className="hover:text-[#0F172A] transition-colors">
              12 Uygulama
            </a>
            <a href="#etkinlik" className="hover:text-[#0F172A] transition-colors">
              Sınıf Etkinliği
            </a>
            <a href="#ilerleme" className="hover:text-[#0F172A] transition-colors">
              İlerleme Tablosu
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
