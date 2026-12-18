import { StyleSheet, Text } from 'react-native';
import { COLORS } from '../constants/theme';

interface BrandLogoProps {
  size?: number;
}

export function BrandLogo({ size = 26 }: BrandLogoProps) {
  return (
    <Text style={[styles.base, { fontSize: size, lineHeight: size * 1.15 }]}>
      <Text style={styles.accentRed}>Grid </Text>
      <Text style={styles.white}>Hub</Text>
      <Text style={styles.accentCyan}>.</Text>
    </Text>
  );
}

const styles = StyleSheet.create({
  base: {
    fontFamily: 'Inter_900Black_Italic',
    letterSpacing: -0.8,
    paddingRight: 4, // Evita que Android recorte el punto inclinado
  },
  accentRed: {
    color: COLORS.red,
  },
  white: {
    color: COLORS.text,
  },
  accentCyan: {
    color: COLORS.cyan,
  },
});