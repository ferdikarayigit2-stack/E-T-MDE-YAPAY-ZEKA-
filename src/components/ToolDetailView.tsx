import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import type { EducationalTool } from '../data/toolsData';
import { ActivityRunner, type AudienceFocus } from './ActivityRunner';

interface ToolDetailViewProps {
  tool: EducationalTool;
  audienceFocus: AudienceFocus;
  completedSteps: number[];
  onToggleStepComplete: (toolId: string, stepNumber: number) => void;
  onResetToolProgress: (toolId: string) => void;
  prevTool?: EducationalTool;
  nextTool?: EducationalTool;
  onSelectTool: (toolId: string) => void;
}

export function ToolDetailView({
  tool,
  audienceFocus,
  completedSteps,
  onToggleStepComplete,
  onResetToolProgress,
  prevTool,
  nextTool,
  onSelectTool,
}: ToolDetailViewProps) {
  return (
    <article className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-xl p-6 sm:p-8 lg:p-10">
      {/* Tool Header */}
      <header className="pb-8 border-b border-[#E2E8F0]">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#475569] mb-2">
          <span className="font-mono tabular-nums text-[#1D4ED8] font-medium">
            Bölüm {tool.order}
          </span>
          <span aria-hidden="true">·</span>
          <span>{tool.categoryLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{tool.activity.duration} Sınıf Etkinliği</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight mb-3">
          {tool.order}. {tool.name}
        </h2>
        <p className="text-base text-[#475569] leading-relaxed max-w-3xl">
          {tool.overview}
        </p>
      </header>

      {/* 1. Temel Özellikleri */}
      <section aria-labelledby="features-heading" className="py-8 border-b border-[#E2E8F0]">
        <h3
          id="features-heading"
          className="text-lg font-bold text-[#0F172A] mb-5"
        >
          Temel Özellikleri
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
          {tool.features.map((feature, idx) => (
            <div key={feature.title} className="space-y-1.5">
              <h4 className="text-sm font-semibold text-[#0F172A]">
                <span className="font-mono tabular-nums text-[#1D4ED8] mr-2">
                  0{idx + 1}.
                </span>
                {feature.title}
              </h4>
              <p className="text-sm text-[#475569] leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Eğitimde Nerede Kullanılır? */}
      <section aria-labelledby="uses-heading" className="py-8 border-b border-[#E2E8F0]">
        <h3 id="uses-heading" className="text-lg font-bold text-[#0F172A] mb-4">
          Eğitimde Nerede Kullanılır?
        </h3>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3.5">
          {tool.educationUses.map((useCase) => (
            <li
              key={useCase}
              className="flex items-start gap-3 text-sm text-[#0F172A] leading-relaxed"
            >
              <Check className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{useCase}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 3. Öğretmen ve Öğrencinin İşini Nasıl Kolaylaştırır? */}
      <section aria-labelledby="benefits-heading" className="py-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
          <h3 id="benefits-heading" className="text-lg font-bold text-[#0F172A]">
            Öğretmen ve Öğrencinin İşini Nasıl Kolaylaştırır?
          </h3>
          {audienceFocus !== 'both' && (
            <span className="text-xs text-[#475569]">
              Görünüm filtresi: {audienceFocus === 'teacher' ? 'Yalnızca Öğretmen Odağı' : 'Yalnızca Öğrenci Odağı'}
            </span>
          )}
        </div>

        <div
          className={`grid grid-cols-1 ${
            audienceFocus === 'both' ? 'md:grid-cols-2' : ''
          } gap-8`}
        >
          {(audienceFocus === 'both' || audienceFocus === 'teacher') && (
            <div className="p-5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
              <h4 className="text-sm font-bold text-[#1D4ED8] mb-3.5">
                Öğretmen İçin Kolaylıklar
              </h4>
              <ul className="space-y-3">
                {tool.teacherBenefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-2.5 text-sm text-[#0F172A] leading-relaxed"
                  >
                    <span className="font-mono text-[#1D4ED8] shrink-0" aria-hidden="true">
                      –
                    </span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {(audienceFocus === 'both' || audienceFocus === 'student') && (
            <div className="p-5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
              <h4 className="text-sm font-bold text-[#0F766E] mb-3.5">
                Öğrenci İçin Kolaylıklar
              </h4>
              <ul className="space-y-3">
                {tool.studentBenefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-2.5 text-sm text-[#0F172A] leading-relaxed"
                  >
                    <span className="font-mono text-[#0F766E] shrink-0" aria-hidden="true">
                      –
                    </span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* 4. Interactive Step-by-Step Classroom Activity */}
      <ActivityRunner
        tool={tool}
        audienceFocus={audienceFocus}
        completedSteps={completedSteps}
        onToggleStepComplete={onToggleStepComplete}
        onResetToolProgress={onResetToolProgress}
        nextToolName={nextTool?.name}
        onGoToNextTool={nextTool ? () => onSelectTool(nextTool.id) : undefined}
      />

      {/* Footer Prev / Next Tool Navigation */}
      <nav
        aria-label="Uygulamalar arası geçiş"
        className="flex items-center justify-between gap-4 pt-8 mt-10 border-t border-[#E2E8F0]"
      >
        {prevTool ? (
          <button
            type="button"
            onClick={() => onSelectTool(prevTool.id)}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#475569] hover:text-[#0F172A] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>
              {prevTool.order}. {prevTool.name}
            </span>
          </button>
        ) : (
          <div />
        )}

        {nextTool && (
          <button
            type="button"
            onClick={() => onSelectTool(nextTool.id)}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#1D4ED8] hover:text-[#1E40AF] transition-colors cursor-pointer"
          >
            <span>
              {nextTool.order}. {nextTool.name}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </nav>
    </article>
  );
}
