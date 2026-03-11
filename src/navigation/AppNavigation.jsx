import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import AppStack from './AppStack/AppStack';
import AuthStack from './AuthStack/AuthStack';
import { useAuth } from '../context/AuthContext';
import { NavigationContainer } from '@react-navigation/native';

const AppNavigation = () => {
    const { accessToken, isLoading } = useAuth(); // Changed from token to accessToken

    if (isLoading) {
        return (
            <View style={styles.loadingContainer}>
                <Text style={styles.loadingText}>Loading...</Text>
            </View>
        );
    }

    return (
        <NavigationContainer>
            {accessToken ? <AppStack /> : <AuthStack />} {/* Changed from token to accessToken */}
        </NavigationContainer>
    );
};

export default AppNavigation;

const styles = StyleSheet.create({
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
    },
    loadingText: {
        fontSize: 18,
        color: '#333',
    },
});