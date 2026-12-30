import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  RotateCcw,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { EducationalTool } from '../data/toolsData';

export type AudienceFocus = 'both' | 'teacher' | 'student';

interface ActivityRunnerProps {
  tool: EducationalTool;
  audienceFocus: AudienceFocus;
  completedSteps: number[];
  onToggleStepComplete: (toolId: string, stepNumber: number) => void;
  onResetToolProgress: (toolId: string) => void;
  nextToolName?: string;
  onGoToNextTool?: () => void;
}

export function ActivityRunner({
  tool,
  audienceFocus,
  completedSteps,
  onToggleStepComplete,
  onResetToolProgress,
  nextToolName,
  onGoToNextTool,
}: ActivityRunnerProps) {
  const { activity } = tool;
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Reset to first incomplete step when switching tools
  useEffect(() => {
    const firstIncomplete = activity.steps.findIndex(
      (s) => !completedSteps.includes(s.stepNumber)
    );
    setActiveStepIndex(firstIncomplete === -1 ? 0 : firstIncomplete);
    setCopiedKey(null);
  }, [tool.id]);

  const currentStep = activity.steps[activeStepIndex] ?? activity.steps[0];
  const isCurrentCompleted = completedSteps.includes(currentStep.stepNumber);
  const completedCount = completedSteps.length;
  const totalSteps = activity.steps.length;
  const allCompleted = completedCount === totalSteps;
  const progressPercent = Math.round((completedCount / totalSteps) * 100);

  const handleCopySample = async () => {
    const key = `${tool.id}-${currentStep.stepNumber}`;
    try {
      await navigator.clipboard.writeText(currentStep.sampleContent);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 2000);
    } catch {
      // Fallback copy method if clipboard API is restricted
      const textarea = document.createElement('textarea');
      textarea.value = currentStep.sampleContent;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 2000);
    }
  };

  const handleCompleteAndContinue = () => {
    if (!isCurrentCompleted) {
      onToggleStepComplete(tool.id, currentStep.stepNumber);
    }
    if (activeStepIndex < totalSteps - 1) {
      setActiveStepIndex((prev) => prev + 1);
    }
  };

  const isCopied = copiedKey === `${tool.id}-${currentStep.stepNumber}`;

  return (
    <section
      id="etkinlik"
      aria-labelledby="activity-heading"
      className="scroll-mt-24 pt-10 border-t border-[#E2E8F0]"
    >
      {/* Activity Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-xs font-medium text-[#0F766E] mb-1.5">
            Sınıf İçi Uygulama Etkinliği · {activity.duration} · {activity.level}
          </p>
          <h3
            id="activity-heading"
            className="text-xl sm:text-2xl font-bold text-[#0F172A] tracking-tight"
          >
            {activity.title}
          </h3>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <div className="text-right">
            <p className="text-xs text-[#475569]">Etkinlik İlerlemesi</p>
            <p className="text-sm font-semibold text-[#0F172A] font-mono tabular-nums">
              {completedCount} / {totalSteps} Adım ({progressPercent}%)
            </p>
          </div>
          {completedCount > 0 && (
            <button
              type="button"
              onClick={() => {
                onResetToolProgress(tool.id);
                setActiveStepIndex(0);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#475569] hover:text-[#0F172A] border border-[#E2E8F0] hover:border-[#0F172A]/30 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              title="Bu etkinliğin ilerlemesini sıfırla"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Sıfırla
            </button>
          )}
        </div>
      </div>

      {/* Progress bar */}
      <div
        className="w-full h-1.5 bg-[#E2E8F0] rounded-full overflow-hidden mb-6"
        role="progressbar"
        aria-valuenow={progressPercent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${tool.name} etkinlik ilerlemesi`}
      >
        <div
          className="h-full bg-[#0F766E] transition-transform duration-200 origin-left"
          style={{ transform: `scaleX(${progressPercent / 100})` }}
        />
      </div>

      {/* Activity Context Grid (Preparation & Outcome) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-5 mb-6 border-y border-[#E2E8F0] text-sm">
        <div>
          <p className="font-semibold text-[#0F172A] mb-1">Sınıf Hazırlığı ve Ders Alanı</p>
          <p className="text-[#475569] leading-relaxed">{activity.preparation}</p>
          <p className="text-xs text-[#475569] mt-2">
            Ders Alanı: <span className="text-[#0F172A] font-medium">{activity.subjectArea}</span>
          </p>
        </div>
        <div>
          <p className="font-semibold text-[#0F172A] mb-1">Hedeflenen Kazanım</p>
          <p className="text-[#475569] leading-relaxed">{activity.learningOutcome}</p>
        </div>
      </div>

      {/* Interactive Step Selector Rail */}
      <div
        role="tablist"
        aria-label="Etkinlik adımları"
        className="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-6"
      >
        {activity.steps.map((step, index) => {
          const isActive = index === activeStepIndex;
          const isDone = completedSteps.includes(step.stepNumber);

          return (
            <button
              key={step.stepNumber}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveStepIndex(index)}
              className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg border text-left transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                isActive
                  ? 'bg-[#1D4ED8] border-[#1D4ED8] text-[#FFFFFF]'
                  : isDone
                    ? 'bg-[#F8FAFC] border-[#0F766E]/40 text-[#0F172A] hover:border-[#0F766E]'
                    : 'bg-[#FFFFFF] border-[#E2E8F0] text-[#475569] hover:border-[#0F172A]/30 hover:text-[#0F172A]'
              }`}
            >
              <div className="min-w-0">
                <span
                  className={`block text-xs font-mono tabular-nums ${
                    isActive ? 'text-[#FFFFFF]/90' : isDone ? 'text-[#0F766E]' : 'text-[#475569]'
                  }`}
                >
                  Adım {step.stepNumber}
                </span>
                <span className="block text-xs font-medium truncate">
                  {step.durationMinutes} dk
                </span>
              </div>
              {isDone && (
                <Check
                  className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#FFFFFF]' : 'text-[#0F766E]'}`}
                  aria-label="Tamamlandı"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Active Step Workspace */}
      <div
        role="tabpanel"
        className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-5 sm:p-7"
      >
        {/* Step Title & Status */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#E2E8F0]">
          <div>
            <p className="text-xs font-mono tabular-nums text-[#475569] mb-1">
              Adım {currentStep.stepNumber} / {totalSteps} · Tahmini Süre: {currentStep.durationMinutes} Dakika
            </p>
            <h4 className="text-lg sm:text-xl font-bold text-[#0F172A]">
              {currentStep.stepNumber}. {currentStep.title}
            </h4>
          </div>

          <button
            type="button"
            onClick={() => onToggleStepComplete(tool.id, currentStep.stepNumber)}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] ${
              isCurrentCompleted
                ? 'bg-[#0F766E] border-[#0F766E] text-[#FFFFFF] hover:bg-[#0D655E]'
                : 'bg-[#FFFFFF] border-[#E2E8F0] text-[#0F172A] hover:border-[#0F766E] hover:text-[#0F766E]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            {isCurrentCompleted ? 'Adım Tamamlandı' : 'Tamamlandı Olarak İşaretle'}
          </button>
        </div>

        {/* Teacher & Student Step Instructions */}
        <div
          className={`grid grid-cols-1 ${
            audienceFocus === 'both' ? 'lg:grid-cols-2' : ''
          } gap-6 py-6`}
        >
          {(audienceFocus === 'both' || audienceFocus === 'teacher') && (
            <div className="space-y-2">
              <h5 className="text-sm font-semibold text-[#1D4ED8]">
                Öğretmen Rehberliği
              </h5>
              <p className="text-[15px] text-[#0F172A] leading-relaxed">
                {currentStep.teacherGuide}
              </p>
            </div>
          )}

          {(audienceFocus === 'both' || audienceFocus === 'student') && (
            <div className="space-y-2">
              <h5 className="text-sm font-semibold text-[#0F766E]">
                Öğrenci Uygulaması
              </h5>
              <p className="text-[15px] text-[#0F172A] leading-relaxed">
                {currentStep.studentTask}
              </p>
            </div>
          )}
        </div>

        {/* Copyable Classroom Sample / Prompt / Code */}
        <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-lg overflow-hidden">
          <div className="flex items-center justify-between gap-4 px-4 py-2.5 border-b border-[#E2E8F0] bg-[#F8FAFC]/60">
            <span className="text-xs font-medium text-[#475569]">
              {currentStep.sampleLabel}
            </span>
            <button
              type="button"
              onClick={handleCopySample}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-[#0F172A] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] rounded"
            >
              {isCopied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#0F766E]" />
                  <span className="text-[#0F766E]">Kopyalandı</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Kopyala</span>
                </>
              )}
            </button>
          </div>
          <pre className="p-4 text-xs sm:text-[13px] leading-relaxed text-[#0F172A] overflow-x-auto whitespace-pre-wrap break-words font-mono">
            <code>{currentStep.sampleContent}</code>
          </pre>
        </div>

        {/* Expected Output & Step Navigation */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 mt-6 border-t border-[#E2E8F0]">
          <p className="text-xs text-[#475569]">
            Adım Çıktısı:{' '}
            <span className="font-medium text-[#0F172A]">{currentStep.deliverable}</span>
          </p>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              disabled={activeStepIndex === 0}
              onClick={() => setActiveStepIndex((prev) => Math.max(0, prev - 1))}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] text-[#0F172A] hover:border-[#0F172A]/40 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Önceki Adım
            </button>

            {activeStepIndex < totalSteps - 1 ? (
              <button
                type="button"
                onClick={handleCompleteAndContinue}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-[#FFFFFF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isCurrentCompleted ? 'Sonraki Adım' : 'Tamamla ve İlerle'}
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  if (!isCurrentCompleted) {
                    onToggleStepComplete(tool.id, currentStep.stepNumber);
                  }
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg bg-[#0F766E] hover:bg-[#0D655E] text-[#FFFFFF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Check className="w-4 h-4" />
                {isCurrentCompleted ? 'Etkinlik Tamamlandı' : 'Etkinliği Tamamla'}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Completion Callout when all steps are done */}
      {allCompleted && (
        <div className="mt-5 p-5 rounded-xl bg-[#FFFFFF] border border-[#0F766E] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-[#0F766E]">
              Tebrikler · {tool.name} Sınıf Etkinliği Tamamlandı
            </p>
            <p className="text-sm text-[#475569]">
              Bu uygulamadaki tüm {totalSteps} uygulama adımını başarıyla tamamladınız.
            </p>
          </div>
          {nextToolName && onGoToNextTool && (
            <button
              type="button"
              onClick={onGoToNextTool}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-[#FFFFFF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Sonraki: {nextToolName}
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      )}
    </section>
  );
}
