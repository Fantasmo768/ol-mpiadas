import React from 'react';
import { Text, View } from 'react-native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';

import Dashboard from '../screen/Dashboard';
import Help from '../screen/Help';
import Home from '../screen/Home';
import Profile from '../screen/Profile';

const Drawer = createDrawerNavigator();
const Stack = createStackNavigator();

export default function MainDrawer() {
  return (
    <NavigationContainer>
        <Stack.Navigator>
            <Stack.Screen name="MainDashboard">
                {()=>(
                    <Drawer.Navigator>
                        <Drawer.Screen name="Dashboard" component={Dashboard}></Drawer.Screen>
                        <Drawer.Screen name="Help" component={Help}></Drawer.Screen>
                        <Drawer.Screen name="Home" component={Home}></Drawer.Screen>
                        <Drawer.Screen name="Profile" component={Profile}></Drawer.Screen>
                    </Drawer.Navigator>
                )}
            </Stack.Screen>
        </Stack.Navigator>
    </NavigationContainer>
  );
}