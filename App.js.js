import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Import screens
import WelcomeScreen from './screens/WelcomeScreen';
import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import EcoCoinsScreen from './screens/EcoCoinsScreen';
import QuizScreen from './screens/QuizScreen';
import ARVRScreen from './screens/ARVRScreen';
import ClimateScreen from './screens/ClimateScreen';

// Reward Activity Screens
import PlantTreesScreen from './screens/PlantTreesScreen';
import BikeRideScreen from './screens/BikeRideScreen';
import RecycleScreen from './screens/RecycleScreen';

// Extra navigation screens (from Login)
import StudentLogin from './screens/StudentLogin';
import TeacherLogin from './screens/TeacherLogin';
import Details from './screens/Details';
import ForgotPassword from './screens/ForgotPassword';
import SignUp from './screens/SignUp';

// 🚀 New Teacher Space Screen
import TeacherSpace from './screens/TeacherSpace';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="WelcomeScreen"
        screenOptions={{ headerShown: false }}
      >
        {/* Initial Welcome Screen */}
        <Stack.Screen name="WelcomeScreen" component={WelcomeScreen} />

        {/* Login Screen */}
        <Stack.Screen name="LoginScreen" component={LoginScreen} />

        {/* Main Home Screen */}
        <Stack.Screen name="HomeScreen" component={HomeScreen} />

        {/* Feature Screens */}
        <Stack.Screen name="EcoCoinsScreen" component={EcoCoinsScreen} />
        <Stack.Screen name="QuizScreen" component={QuizScreen} />
        <Stack.Screen name="ARVRScreen" component={ARVRScreen} />
        <Stack.Screen name="ClimateScreen" component={ClimateScreen} />

        {/* Reward Activity Screens */}
        <Stack.Screen name="PlantTrees" component={PlantTreesScreen} />
        <Stack.Screen name="BikeRide" component={BikeRideScreen} />
        <Stack.Screen name="Recycle" component={RecycleScreen} />

        {/* Extra Navigation Screens (linked from LoginScreen) */}
        <Stack.Screen name="StudentLogin" component={StudentLogin} />
        <Stack.Screen name="TeacherLogin" component={TeacherLogin} />
        <Stack.Screen name="Details" component={Details} />
        <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
        <Stack.Screen name="SignUp" component={SignUp} />

        {/* 🚀 Teacher Space */}
        <Stack.Screen name="TeacherSpace" component={TeacherSpace} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

