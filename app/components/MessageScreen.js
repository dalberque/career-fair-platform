import React from 'react';

import { 
    FlatList,
 } from 'react-native';

import ListItem from './ListItem';
// temporary trial data array
const messages = [
    {
        id: 1,
        title: "T1",
        subtitle: "D1",
        image: require('../components/assets/profile.jpg')
    },
    {
        id: 2,
        title: "T2",
        subtitle: "D2",
        image: require('../components/assets/profile.jpg')
    }
]
function MessageScreen(props) {
    return (
        <FlatList
            data={messages}
            keyExtractor={messages => messages.id} // this is a function that extracts a unique from the object list
            renderItem={({item}) => 
                <ListItem 
                    title={item.title}
                    description={item.subtitle}
                    Image={item.image}    
                />}
        />
    );
}

export default MessageScreen;