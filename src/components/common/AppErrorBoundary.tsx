import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';

type AppErrorBoundaryProps = {
  children: ReactNode;
  fallbackTitle?: string;
  fallbackDescription?: string;
};

type AppErrorBoundaryState = {
  hasError: boolean;
  error: Error | null;
};

export class AppErrorBoundary extends Component<AppErrorBoundaryProps, AppErrorBoundaryState> {
  state: AppErrorBoundaryState = {
    hasError: false,
    error: null,
  };

  static getDerivedStateFromError(error: Error): AppErrorBoundaryState {
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('[AppErrorBoundary] render crash captured', {
      message: error.message,
      stack: error.stack,
      componentStack: errorInfo.componentStack,
    });
  }

  private handleRetry = () => {
    this.setState({
      hasError: false,
      error: null,
    });
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const title = this.props.fallbackTitle ?? 'Algo deu errado';
    const description =
      this.props.fallbackDescription ??
      'Encontramos um erro inesperado. Toque em "Tentar novamente" para recarregar a tela.';

    return (
      <View className="flex-1 bg-background px-6 items-center justify-center">
        <View className="w-full max-w-[360px] rounded-2xl border border-white/15 bg-[#1C1C1F] p-5">
          <Text className="text-white text-xl font-semibold">{title}</Text>
          <Text className="text-white/75 text-sm mt-2">{description}</Text>
          {this.state.error?.message ? (
            <Text className="text-rose-300 text-xs mt-3" numberOfLines={3}>
              {this.state.error.message}
            </Text>
          ) : null}

          <Pressable
            onPress={this.handleRetry}
            className="mt-5 h-11 rounded-xl bg-emerald-500 items-center justify-center"
          >
            <Text className="text-black font-semibold">Tentar novamente</Text>
          </Pressable>
        </View>
      </View>
    );
  }
}
