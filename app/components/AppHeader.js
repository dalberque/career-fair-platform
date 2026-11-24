import React from 'react';

import { 
    View,
    Image,
    StyleSheet,
 } from 'react-native';

import ListItem from './ListItem';
import Icon from './Icon';
import colors from '../config/colors';

function AppHeader(props) {
    return (
        <ListItem 
            title="Home"
            image={require('../assets/logo2.png')}
            ContentComponent={
                <View style={styles.container} >
                    <Icon name="bell-outline" backgroundColor={colors.medium} />
                    <View style={styles.imageContainer} >
                        <Image style={styles.image} source={require('../assets/welcome.jpg')} />
                    </View>
                </View>
            }
        />
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: "row",
        left: 20,
        justifyContent: "center",
        alignItems: "center"

    },
    image: {
        width: 50,
        height: 50,
        borderRadius: 25,
        border: 20,
    },
    imageContainer: {
        marginLeft: 15,
    }
})
export default AppHeader;