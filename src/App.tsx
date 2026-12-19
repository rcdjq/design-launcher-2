/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { CrownKeyholeEmblem } from './components/finalmix/CrownKeyholeEmblem';
import { FinalMixWorkspace } from './components/finalmix/FinalMixWorkspace';

export default function App() {
  return (
    <div className="min-h-screen bg-[#03060F] text-[#F4F6FC] font-sans-kh flex flex-col">
      <header className="border-b border-[#1B274D] bg-[#060A18]/90 backdrop-blur-md sticky top-0 z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-6">
          <div className="flex items-center gap-3 min-w-0">
            <CrownKeyholeEmblem size={28} className="shrink-0" />
            <span className="font-display-kh text-lg font-semibold tracking-wide text-[#F4F6FC] whitespace-nowrap truncate">
              Kingdom Hearts Final Mix
            </span>
          </div>

          <span className="text-xs font-medium text-[#A3B0D4] whitespace-nowrap shrink-0">
            Android Launcher & Visual Design System
          </span>
        </div>
      </header>

      <FinalMixWorkspace />
    </div>
  );
}
