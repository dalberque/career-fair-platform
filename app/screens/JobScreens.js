import React from 'react';

import { 
    View,
    StyleSheet,
    FlatList,
 } from 'react-native';

import JobCard from '../components/JobCard';
import AppHeader from '../components/AppHeader';
import ListItem from '../components/ListItem';
import AppCard from '../components/AppCard';
import Screen from './Screen';

const jobsAdvert = [
    {
        title: "Graduate Software Engineer",
        subtitle: "Cloud and DevOps Track",
    },
    {
        title: "Junior Data Analyst Intern",
        subtitle: "Cloud and DevOps Track",
    },
]

function JobScreens(props) {
    return (
        <Screen>
            <AppHeader />
            <JobCard />
            <FlatList
                data={jobsAdvert}
                keyExtractor={item => item.title}
                renderItem={({ item }) => 
                    <>
                        <AppCard style={styles.card}>
                            <ListItem 
                                title={item.title}
                                subTitle={item.subtitle}
                            />    
                        </AppCard>
                    </>    
                
                }
            />
        </Screen>
    );
}

const styles = StyleSheet.create({
    card: {
        borderRadius: 25,
        height: 100,
        width: "100%",
        marginTop: 0,
        marginVertical: 10
    }
})
export default JobScreens;