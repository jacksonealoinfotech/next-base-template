'use client';

import { useState } from 'react';
import { FileText } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';

const checklistItems = [
  'Primary business objective or conversion metric you want to move',
  'Target launch window or key commercial milestone',
  'Current website URL, analytics context, or technical constraints',
  'Rough budget range or preferred engagement model',
];

export function ProjectBriefModal() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button type="button" variant="outline" size="sm" onClick={() => setOpen(true)}>
        <FileText className="h-4 w-4" aria-hidden="true" />
        <span>What to include in your brief</span>
      </Button>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Preparing a helpful project brief"
        description="A few details help us give you an accurate timeline and architectural recommendation on our first call."
      >
        <ul className="space-y-3 text-sm text-muted">
          {checklistItems.map((item, idx) => (
            <li key={item} className="flex items-start gap-3">
              <span className="font-mono text-xs font-semibold text-primary">
                0{idx + 1}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex justify-end">
          <Button type="button" onClick={() => setOpen(false)}>
            Got it
          </Button>
        </div>
      </Modal>
    </>
  );
}
