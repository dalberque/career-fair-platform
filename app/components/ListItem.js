import React from 'react';
import { View, StyleSheet, Image, TouchableHighlight } from 'react-native';
import AppText from './AppText';
import colors from '../config/colors';

import ReanimatedSwipeable from "react-native-gesture-handler/ReanimatedSwipeable"

function ListItem({image, ContentComponent, title, subTitle, ImageComponent, onPress, renderRightActions}) {
    return (
        <ReanimatedSwipeable renderRightActions={renderRightActions}>
            <TouchableHighlight 
                underlayColor={colors.medium}
                onPress={onPress}>
                <View style={styles.container}
                    image={image}
                    title={title}
                    subTitle={subTitle}
                    >
                    {ImageComponent}
                    {image && <Image style={styles.image} source={image} />}
                    <View style={styles.detailsContainer} >
                        <AppText style={styles.title}> {title} </AppText>
                        {subTitle && <AppText style={styles.subTitle}> {subTitle} </AppText>}
                    </View>
                    {ContentComponent}
                </View>
            </TouchableHighlight>
        </ReanimatedSwipeable>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        backgroundColor: colors.white,
        padding: 10,
    },
    detailsContainer: {
        marginLeft: 10,
        justifyContent: "center"
    },
    image: {
        width: 70,
        height: 70,
        borderRadius: 35,
    },
    subTitle: {
        color: colors.medium,
    },
    title: {
        fontWeight: "700",
    }
})
export default ListItem;