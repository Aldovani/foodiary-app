import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,

  },
  content: {
    flex: 1,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ctaContainer: {
    width: '100%',
    alignItems: 'center',
  },
  heading: {
    letterSpacing: -0.32,
    textAlign: 'center',
    maxWidth: 311,
  },
  ctaContent: {
    padding: 20,
    marginTop: 24,
    width: '100%',
    alignItems: 'center',
  },

  signInContainer: {
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    paddingVertical: 14,
  },
});
