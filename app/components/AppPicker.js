import React, { useState } from 'react';

import { 
    View,
    StyleSheet,
    TouchableWithoutFeedback,
    Modal,
    Button,
    FlatList,
 } from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';
import defaultStyles from '../config/styles';
import AppText from './AppText';
import ListItem from './ListItem';
import PickerItem from './PickerItem';


function AppPicker({ icon, items, placeholder, onSelectItem, selectedItem }) {
    const[modalVisible, setModalVisible] = useState(false);
    return (
        <>
            <TouchableWithoutFeedback onPress={() => setModalVisible(true)}>
                <View style={styles.container}>
                    {icon && <MaterialCommunityIcons 
                        name={icon} 
                        size={20} 
                        color={defaultStyles.colors.medium}
                    />}
                    <AppText style={styles.text}> {selectedItem ? selectedItem.name : placeholder} </AppText>
                    <MaterialCommunityIcons 
                        name="chevron-down"
                        size={20} 
                        color={defaultStyles.colors.medium}
                    />
                </View>
            </TouchableWithoutFeedback>
            <Modal visible={modalVisible} animationType="slide">
                <Button title='close' onPress={() => setModalVisible(false)} />
                <FlatList
                    data={items}
                    keyExtractor={item => item.id.toString()}
                    renderItem={({ item }) => 
                        <PickerItem
                        name={item.name}
                        onPress={() => {
                            setModalVisible(false);
                            onSelectItem(item);
                        }
                        }
                    />
                    }
                />
            </Modal>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: defaultStyles.colors.light,
        borderRadius: 25,
        padding: 15,
        marginVertical: 10,
        flexDirection: "row",
        alignItems: "center"
    },
    text: {
        flex: 1
    }
})
export default AppPicker;