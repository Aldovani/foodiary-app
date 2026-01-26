import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useImperativeHandle, useRef } from 'react';
import { Alert, TextInput } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ISignInBottomSheet } from './ISign-in-bottom-sheet';

export function useSignBottomSheetController(ref: React.Ref<ISignInBottomSheet>) {
  const bottomSheetModalRef = useRef<BottomSheetModal>(null);
  const safeAreaInsets = useSafeAreaInsets();
  const passwordInputRef = useRef<TextInput>(null);

  useImperativeHandle(ref, () => ({
    open: () => {
      bottomSheetModalRef.current?.present();
    },
  }), []);

  function handleSubmit() {
    Alert.alert('Submit', 'Form submitted!');
  }

  return {
    handleSubmit,
    bottomSheetModalRef,
    safeAreaInsets,
    passwordInputRef,
  };
}
