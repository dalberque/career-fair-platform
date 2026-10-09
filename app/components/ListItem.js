import React from 'react';
import { 
    View,
    StyleSheet,
    Image,
 } from 'react-native';
import AppText from './AppText';
function ListItem({title, subtitle, image}) {
    return (
        <View style={styles.container}>
            <Image style={styles.image} source={image} />
            <View style={styles.detailContainer} >
                <AppText> {title} </AppText>    
                <AppText> {subtitle} </AppText>    
            </View>
        </View>
    );
}
const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
    },
    image: {
        with: 70,
        height: 70,
        borderRadius: 50

    },
    detailContainer:{
        flexDirection: "column"
    }
})

export default ListItem;