/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { ExamProvider, useExam } from './context/ExamContext';
import { BottomNavBar } from './components/BottomNavBar';
import { AnswerKeyScreen } from './screens/AnswerKeyScreen';
import { DownloadScreen } from './screens/DownloadScreen';
import { ExamEditorScreen } from './screens/ExamEditorScreen';
import { ExamRunnerScreen } from './screens/ExamRunnerScreen';
import { FeedbackDetailScreen } from './screens/FeedbackDetailScreen';
import { FormatReplicationScreen } from './screens/FormatReplicationScreen';
import { HomeScreen } from './screens/HomeScreen';
import { OsdSprechenScreen } from './screens/OsdSprechenScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import { SpeakingTopicsScreen } from './screens/SpeakingTopicsScreen';
import { VocabularyScreen } from './screens/VocabularyScreen';

const ExamAppContent: React.FC = () => {
  const { currentScreen, settings } = useExam();

  // Apply dark mode and font styles dynamically
  useEffect(() => {
    const isDark =
      settings.themeMode === 'dark' ||
      (settings.themeMode === 'system' &&
        window.matchMedia('(prefers-color-scheme: dark)').matches);
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    // Apply font scale
    document.documentElement.style.fontSize = `${settings.fontSizeScale * 100}%`;

    // Apply font family
    if (settings.fontStyleName.includes('Serif')) {
      document.body.style.fontFamily = "'Georgia', 'Times New Roman', serif";
    } else if (settings.fontStyleName.includes('Monospace')) {
      document.body.style.fontFamily = "'Courier New', Courier, monospace";
    } else {
      document.body.style.fontFamily =
        "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
    }
  }, [settings.themeMode, settings.fontSizeScale, settings.fontStyleName]);

  const renderScreen = () => {
    switch (currentScreen) {
      case 'EXAM_RUNNER':
        return <ExamRunnerScreen />;
      case 'EXAM_EDITOR':
        return <ExamEditorScreen />;
      case 'ANSWER_KEY':
        return <AnswerKeyScreen />;
      case 'OSD_SPRECHEN':
        return <OsdSprechenScreen />;
      case 'DOWNLOAD':
        return <DownloadScreen />;
      case 'FORMAT_REPLICATION':
        return <FormatReplicationScreen />;
      case 'SETTINGS':
        return <SettingsScreen />;
      case 'FEEDBACK_DETAIL':
        return <FeedbackDetailScreen />;
      case 'SPEAKING_TOPICS':
        return <SpeakingTopicsScreen />;
      case 'VOCABULARY':
        return <VocabularyScreen />;
      case 'DASHBOARD':
      default:
        return <HomeScreen />;
    }
  };

  return (
    <div className="relative min-h-screen">
      {renderScreen()}
      <BottomNavBar />
    </div>
  );
};

export default function App() {
  return (
    <ExamProvider>
      <ExamAppContent />
    </ExamProvider>
  );
}
