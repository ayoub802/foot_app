import { View, Text } from 'react-native'
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
  ComboboxValue,
  OptionType,
} from '../../components/ui/combobox';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

const frameworks: OptionType[] = [
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
  { value: 'angular', label: 'Angular' },
  { value: 'svelte', label: 'Svelte' },
  { value: 'next', label: 'Next.js' },
  { value: 'nuxt', label: 'Nuxt.js' },
];

const ExploreScreen = () => {
    const [value, setValue] = useState<OptionType | null>(null);


  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{width: "90%", alignSelf: "center"}}>
        <Text>ExploreScreen</Text>
      </View>
    </SafeAreaView>
  )
}

export default ExploreScreen