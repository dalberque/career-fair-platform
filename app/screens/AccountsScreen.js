import React from 'react';

import { 
    StyleSheet,
    View,
    FlatList,
 } from 'react-native';

import colors from '../config/colors';
import Icon from '../components/Icon';
import ListItem from '../components/ListItem';
import ListItemSeparator from '../components/ListItemSeparator';
import Screen from './Screen';

const menuItems = [
    {
        title: "My Applications",
        icon: {
            name : "format-list-bulleted",
            backgroundColor: colors.primary,
        }
    },
    {
        title: "Notifications",
        icon: {
            name : "email",
            backgroundColor: colors.secondary,
        }
    },

]

function AccountsScreen(props) {
    return (
        <Screen>
            <View style={styles.container} >
                <ListItem
                    title="Albert Safi"
                    subTitle="albertsafi21@gmail.com"
                    image={require('../assets/welcome.jpg')}
                />
            </View>
            <View style={styles.container}>
                <FlatList 
                    data={menuItems}
                    keyExtractor={item => item.title}
                    ItemSeparatorComponent={ListItemSeparator}
                    renderItem={
                        ({ item }) => 
                            <ListItem 
                                title={item.title}
                                ImageComponent={
                                    <Icon 
                                    name={item.icon.name} 
                                    backgroundColor={item.icon.backgroundColor} 
                                    />
                                }
                            />   
                    }
                />
            </View>
            <ListItem
                title="log out"
                ImageComponent={
                    <Icon name="logout" backgroundColor="#ffe66d" />
                }
            />
        </Screen>
    );
}

const styles = StyleSheet.create({
    container: {
        marginVertical: 20,
    }
})
export default AccountsScreen;