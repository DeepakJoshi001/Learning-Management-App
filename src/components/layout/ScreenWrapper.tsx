import React from 'react';
import { 
  KeyboardAvoidingView, 
  Platform, 
  ScrollView, 
  View, 
  StatusBar 
} from 'react-native';
import { SafeAreaView, Edge } from 'react-native-safe-area-context';

interface ScreenWrapperProps {
  children: React.ReactNode;
  withScroll?: boolean;
  bg?: string;
  edges?: Edge[];
  className?: string;
}

/**
 * ScreenWrapper: A utility component that centralizes Safe Area handling,
 * Status Bar styling, and Optional Scrolling/Keyboard behavior.
 */
export const ScreenWrapper: React.FC<ScreenWrapperProps> = ({
  children,
  withScroll = false,
  bg = '#1e1e1e',
  edges = ['top', 'left', 'right'],
  className = '',
}) => {
  const Content = withScroll ? ScrollView : View;

  return (
    <SafeAreaView 
      edges={edges} 
      className="flex-1"
      style={{ backgroundColor: bg }}
    >
      <StatusBar barStyle="light-content" backgroundColor={bg} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <Content 
          className={`flex-1 ${className}`}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={withScroll ? { flexGrow: 1 } : undefined}
        >
          {children}
        </Content>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};
