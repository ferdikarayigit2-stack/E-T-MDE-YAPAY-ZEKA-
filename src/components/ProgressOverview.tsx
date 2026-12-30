import { ArrowUpRight, Check, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import type { EducationalTool } from '../data/toolsData';

const BANNER_IMAGE_PATH = '/src/assets/images/classroom_activity_banner_1798570098705.jpg';

interface ProgressOverviewProps {
  tools: EducationalTool[];
  selectedToolId: string;
  progressMap: Record<string, number[]>;
  onSelectTool: (toolId: string) => void;
  onResetAllProgress: () => void;
}

export function ProgressOverview({
  tools,
  selectedToolId,
  progressMap,
  onSelectTool,
  onResetAllProgress,
}: ProgressOverviewProps) {
  const [imgError, setImgError] = useState(false);

  const totalStepsCount = tools.reduce((acc, t) => acc + t.activity.steps.length, 0);
  const completedStepsCount = tools.reduce(
    (acc, t) => acc + (progressMap[t.id]?.length ?? 0),
    0
  );
  const completedToolsCount = tools.filter(
    (t) => (progressMap[t.id]?.length ?? 0) === t.activity.steps.length
  ).length;

  return (
    <section
      id="ilerleme"
      aria-labelledby="progress-heading"
      className="scroll-mt-24 py-16 border-t border-[#E2E8F0]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top split banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-10">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs font-medium text-[#1D4ED8] mb-2">
              12 Uygulama · Sınıf İçi Etkinlik Çizelgesi
            </p>
            <h2
              id="progress-heading"
              className="text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight mb-3"
            >
              Tüm Uygulamalar ve Etkinlik Takibi
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed max-w-2xl mb-6">
              Her uygulamanın sınıf etkinliğini tamamladıkça ilerlemeniz tarayıcınızda otomatik olarak saklanır. Aşağıdaki listeden dilediğiniz bölüme tek tıkla geçebilirsiniz.
            </p>

            <div className="flex flex-wrap items-center gap-6 text-sm">
              <div>
                <span className="block text-xs text-[#475569]">Tamamlanan Uygulama</span>
                <span className="font-mono tabular-nums text-lg font-bold text-[#0F172A]">
                  {completedToolsCount} / {tools.length}
                </span>
              </div>
              <div className="h-8 w-px bg-[#E2E8F0]" aria-hidden="true" />
              <div>
                <span className="block text-xs text-[#475569]">Tamamlanan Adım</span>
                <span className="font-mono tabular-nums text-lg font-bold text-[#0F766E]">
                  {completedStepsCount} / {totalStepsCount}
                </span>
              </div>

              {completedStepsCount > 0 && (
                <button
                  type="button"
                  onClick={onResetAllProgress}
                  className="ml-auto inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#475569] hover:text-[#0F172A] border border-[#E2E8F0] bg-[#FFFFFF] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Tüm İlerlemeyi Sıfırla
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="h-full min-h-[180px] rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] overflow-hidden flex items-center justify-center">
              {!imgError ? (
                <img
                  src={BANNER_IMAGE_PATH}
                  alt="Adım adım öğrenme akışını temsil eden sade eğitim diyagramı"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="p-6 text-center space-y-2">
                  <p className="font-mono text-xs text-[#1D4ED8]">01 → 12</p>
                  <p className="text-sm font-semibold text-[#0F172A]">
                    Adım Adım Sınıf Uygulama Rehberi
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Clean 12-Tool Summary Table */}
        <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-xs font-medium text-[#475569]">
                  <th className="py-3.5 px-4 sm:px-6 w-16">No</th>
                  <th className="py-3.5 px-4">Uygulama</th>
                  <th className="py-3.5 px-4 hidden md:table-cell">Sınıf Etkinliği</th>
                  <th className="py-3.5 px-4 hidden sm:table-cell whitespace-nowrap">Süre</th>
                  <th className="py-3.5 px-4 whitespace-nowrap">İlerleme</th>
                  <th className="py-3.5 px-4 sm:px-6 text-right">Aç</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] text-sm">
                {tools.map((tool) => {
                  const doneCount = progressMap[tool.id]?.length ?? 0;
                  const stepTotal = tool.activity.steps.length;
                  const isFinished = doneCount === stepTotal;
                  const isCurrent = tool.id === selectedToolId;

                  return (
                    <tr
                      key={tool.id}
                      onClick={() => onSelectTool(tool.id)}
                      className={`transition-colors cursor-pointer ${
                        isCurrent ? 'bg-[#1D4ED8]/[0.04]' : 'hover:bg-[#F8FAFC]'
                      }`}
                    >
                      <td className="py-3.5 px-4 sm:px-6 font-mono tabular-nums text-xs text-[#475569]">
                        {tool.order}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="font-semibold text-[#0F172A] block">
                          {tool.name}
                        </span>
                        <span className="text-xs text-[#475569] block md:hidden mt-0.5">
                          {tool.activity.title}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-[#475569] hidden md:table-cell">
                        {tool.activity.title}
                      </td>
                      <td className="py-3.5 px-4 font-mono tabular-nums text-xs text-[#475569] hidden sm:table-cell whitespace-nowrap">
                        {tool.activity.duration}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1.5 font-mono tabular-nums text-xs font-medium ${
                            isFinished
                              ? 'text-[#0F766E]'
                              : doneCount > 0
                                ? 'text-[#1D4ED8]'
                                : 'text-[#475569]'
                          }`}
                        >
                          {isFinished && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                          {doneCount}/{stepTotal} Adım
                        </span>
                      </td>
                      <td className="py-3.5 px-4 sm:px-6 text-right">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectTool(tool.id);
                          }}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] hover:text-[#1E40AF] whitespace-nowrap cursor-pointer"
                        >
                          İncele
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
