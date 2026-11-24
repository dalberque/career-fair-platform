import React, { useState } from 'react';
import { 
    FlatList,
    View,
 } from 'react-native';
import ListItem from '../components/ListItem';
import ListItemSeparator from '../components/ListItemSeparator';
import ListItemDeleteAction from '../components/ListItemDeleteAction';

// this is a sample example data to test the list item feature:
// to be replaced dynamically by database messages(notifications)
const initialMessages = [
    {
        id: 1,
        title: "T1",
        description: "D1",
        image: require('../assets/logo.png')
    },
    {
        id: 2,
        title: "T2",
        description: "D2",
        image: require('../assets/welcome.jpg')
    }
]

function MessagesScreen(props) {
    // handle the state so that the messages are rerendered
    const [messages, setMessages] = useState(initialMessages);
    const [refreshing, setRefreshing] = useState(false) //handling pull to refresh

    const handleDelete = message => {
        //remove a given message from the array
        setMessages(messages.filter((m) => m.id !== message.id));
        //delete the message from the backend
    }
    return (
        <FlatList 
            data={messages}
            keyExtractor={messages => messages.id.toString()}
            renderItem={({item}) => 
                <ListItem 
                    title={item.title}
                    subTitle={item.description}
                    image={item.image}
                    onPress={() => console.log("message selected", item)}
                    renderRightActions={
                        () => <ListItemDeleteAction
                            onPress={() => handleDelete(item)}
                        />
                    }
                />
            }
            ItemSeparatorComponent={ListItemSeparator}
            refreshing={refreshing}
            onRefresh={
                // pull the new messages from the backend from this section
                () => {setMessages([
                    {
                        id: 2,
                        title: "T2",
                        description: "D2",
                        image: require('../assets/welcome.jpg')
                    }
                ])}
            }
        >
        </FlatList>
    );
}

export default MessagesScreen;