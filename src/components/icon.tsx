import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import { View, type ColorValue } from 'react-native';

/** SF Symbol für iOS, Material Symbol für die Web-Vorschau. */
const icons = {
  add: { ios: 'plus', web: 'add' },
  checked: { ios: 'checkmark.circle.fill', web: 'check_circle' },
  unchecked: { ios: 'circle', web: 'circle' },
  list: { ios: 'checklist', web: 'checklist' },
  unknown: { ios: 'questionmark.circle', web: 'help' },
} as const satisfies Record<string, SymbolViewProps['name']>;

export type IconName = keyof typeof icons;

type IconProps = { name: IconName; size: number; color: ColorValue };

/** Rein dekorativ. Die Bedeutung gehört in das Label des umgebenden Elements. */
export function Icon({ name, size, color }: IconProps) {
  return (
    <View aria-hidden>
      <SymbolView name={icons[name]} size={size} tintColor={color} />
    </View>
  );
}
