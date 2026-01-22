import React from 'react';
import { StudyCase, StudyStatus } from '../../domain';
import { StudyCard } from './StudyCard';

interface StudyColumnProps {
  title: string;
  status: StudyStatus;
  studies: StudyCase[];
  onTransition: (id: string, target: StudyStatus) => void;
  transitioningIds: string[];
  allowTransition: (current: StudyStatus) => StudyStatus[];
}

export const StudyColumn: React.FC<StudyColumnProps> = ({
  title,
  status,
  studies,
  onTransition,
  transitioningIds,
  allowTransition,
}) => (
  <section className="flex flex-col gap-4 border border-gray-200 rounded-3xl bg-gradient-to-b from-white via-white to-gray-50 p-4 shadow-sm">
    <header className="flex items-center justify-between">
      <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
      <span className="text-sm font-medium text-gray-500">{studies.length} casos</span>
    </header>

    {studies.length === 0 ? (
      <p className="text-sm text-gray-500">No hay procesos en esta etapa.</p>
    ) : (
      <div className="space-y-3">
        {studies.map((study) => (
          <StudyCard
            key={study.id}
            study={study}
            allowedTransitions={allowTransition(study.status)}
            onTransition={onTransition}
            transitioning={transitioningIds.includes(study.id)}
          />
        ))}
      </div>
    )}
  </section>
);
