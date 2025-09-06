import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';

import LessonStart from '../components/LessonStart';
import ExercisePlayer from '../components/ExercisePlayer';
import CompletionScreen from '../components/CompletionScreen';

// export type RootStackParamList = {
//   Start: undefined;
//   Player: undefined;
//   Completion: undefined;
// };

const Stack = createStackNavigator();

const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Start" component={LessonStart} />
        <Stack.Screen name="Player" component={ExercisePlayer} />
        <Stack.Screen name="Completion" component={CompletionScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
