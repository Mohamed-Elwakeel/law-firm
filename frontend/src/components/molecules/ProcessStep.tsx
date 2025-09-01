'use client';

import { clsx } from 'clsx';

interface ProcessStepData {
  title: string;
  description: string;
  icon?: string;
}

interface ProcessStepProps {
  step: ProcessStepData;
  index: number;
  isLast?: boolean;
  locale: string;
  className?: string;
}

const ProcessStep = ({ step, index, isLast, className }: ProcessStepProps) => {
  return (
    <div className={clsx('relative flex items-start gap-4', className)}>
      {/* Step Number/Icon */}
      <div className='relative flex-shrink-0'>
        <div className='w-14 h-14 rounded-full bg-gradient-to-br from-brown-600 to-brown-700 text-white flex items-center justify-center font-bold text-xl shadow-xl border-2 border-brown-500/20'>
          {step.icon ? (
            <span className='text-xl'>{step.icon}</span>
          ) : (
            <span>{index + 1}</span>
          )}
        </div>

        {/* Connecting Line */}
        {!isLast && (
          <div className='absolute top-14 left-1/2 transform -translate-x-1/2 w-0.5 h-16 bg-gradient-to-b from-brown-400 to-brown-300' />
        )}
      </div>

      {/* Content */}
      <div className='flex-1 pb-8'>
        <h4 className='text-xl font-semibold text-gray-900 mb-2'>
          {step.title}
        </h4>

        <p className='text-gray-600 leading-relaxed'>{step.description}</p>
      </div>
    </div>
  );
};

export default ProcessStep;
