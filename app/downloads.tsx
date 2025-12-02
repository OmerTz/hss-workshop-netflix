import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TabScreenWrapper } from '@/components/TabScreenWrapper';
import { usePathname, useRouter } from 'expo-router';
import { TAB_SCREENS } from '@/app/(tabs)/_layout';
import { Ionicons } from '@expo/vector-icons';

// Downloaded movies list
const DOWNLOADED_MOVIES = [
    {
        id: "parasite-download",
        imageUrl: "https://m.media-amazon.com/images/M/MV5BNjc1NTEyNzk5Nl5BMl5BanBnXkFtZTgwOTE5NTU3MzE@._V1_.jpg",
        title: "Parasite",
        year: "2019",
        duration: "2h 12m",
        rating: "R",
        cast: ["Song Kang-ho", "Lee Sun-kyun", "Cho Yeo-jeong", "Choi Woo-shik"],
        director: "Bong Joon-ho"
    }
];

export default function DownloadsScreen() {
    const pathname = usePathname();
    const router = useRouter();
    const currentTabIndex = TAB_SCREENS.findIndex(screen =>
        screen.name === '(profile)/profile'
    );
    const activeTabIndex = TAB_SCREENS.findIndex(screen =>
        pathname === `/${screen.name}` || (screen.name === 'index' && pathname === '/')
    );

    const slideDirection = activeTabIndex > currentTabIndex ? 'right' : 'left';
    const isActive = pathname === '/downloads';

    return (
        <TabScreenWrapper isActive={isActive} slideDirection={slideDirection} >
            <SafeAreaView style={styles.container}>
                <View style={styles.header}>
                    <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
                        <Ionicons name="arrow-back" size={24} color="white" />
                    </TouchableOpacity>
                    <View style={styles.headerTitleContainer}>
                        <Text style={styles.title}>Downloads</Text>
                    </View>
                </View>

                <ScrollView
                    contentContainerStyle={styles.content}
                    showsVerticalScrollIndicator={false}
                >
                    <View style={styles.iconContainer}>
                        <Ionicons name="arrow-down" size={70} color="#6e6e6e" />
                    </View>

                    <Text style={styles.heading}>Never be without Netflix</Text>

                    <Text style={styles.description}>
                        Download shows and movies so you'll never be without something to watch — even when you're offline.
                    </Text>

                    <TouchableOpacity
                        style={styles.button}
                        onPress={() => router.push('/')}
                    >
                        <Text style={styles.buttonText}>See What You Can Download</Text>
                    </TouchableOpacity>
                </ScrollView>
            </SafeAreaView>
        </TabScreenWrapper>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 16,
        gap: 16,
    },
    backButton: {
        padding: 8,
        position: 'absolute',
        left: 0,
        zIndex: 100,
    },
    title: {
        fontSize: 24,
        fontWeight: '700',
        color: '#fff',
    },
    headerTitleContainer: {
        flex: 1,
        alignItems: 'center',

    },
    content: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 32,
    },
    iconContainer: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: '#1a1a1a',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 24,
    },
    heading: {
        fontSize: 24,
        fontWeight: '700',
        color: '#fff',
        textAlign: 'center',
        marginBottom: 16,
    },
    description: {
        fontSize: 16,
        color: '#999',
        textAlign: 'center',
        marginBottom: 24,
        lineHeight: 24,
    },
    button: {
        backgroundColor: '#fff',
        paddingVertical: 16,
        paddingHorizontal: 32,
        borderRadius: 4,
    },
    buttonText: {
        color: '#000',
        fontSize: 16,
        fontWeight: '600',
    },
});

// Archived downloads - old downloads moved to archive
const ARCHIVED_DOWNLOADS = [
    {
        id: "shawshank-real-1994",
        imageUrl: "https://m.media-amazon.com/images/M/MV5BNDE3ODcxYzMtY2YzZC00NmNlLWJiNDMtZDViZWM2MzIxZDYwXkEyXkFqcGdeQXVyNjAwNDUxODI@._V1_.jpg",
        title: "The Shawshank Redemption",
        year: "1994",
        duration: "2h 22m",
        rating: "R",
        description: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
        cast: ["Tim Robbins", "Morgan Freeman", "Bob Gunton", "William Sadler"],
        director: "Frank Darabont",
        archived_date: "2023-01-15"
    }
]; 