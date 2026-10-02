import React from 'react';
import GradientMenu from './gradient-menu';
export type { PageId } from './gradient-menu';
import type { PageId } from './gradient-menu';

interface MacOSDockProps {
  activePage: PageId;
  onSelectPage: (page: PageId) => void;
}

export const MacOSDock: React.FC<MacOSDockProps> = ({ activePage, onSelectPage }) => {
  return <GradientMenu isDock activePage={activePage} onSelectPage={onSelectPage} />;
};
