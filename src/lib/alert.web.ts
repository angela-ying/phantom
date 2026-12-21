import type { AlertButton } from 'react-native';

/**
 * React Native Web's Alert does nothing, so on the web: one button (or none) is a
 * plain alert; with a cancel button it's a confirm that runs the other button's action.
 */
export const Alert = {
  alert(title: string, message?: string, buttons?: AlertButton[]) {
    const text = message ? `${title}\n\n${message}` : title;
    const cancel = buttons?.find((b) => b.style === 'cancel');
    const action = buttons?.find((b) => b !== cancel);
    if (cancel && action) {
      if (window.confirm(text)) action.onPress?.();
      else cancel.onPress?.();
      return;
    }
    window.alert(text);
    action?.onPress?.();
  },
};
