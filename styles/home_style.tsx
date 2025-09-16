import { Dimensions, StyleSheet } from "react-native";

const { width, height } = Dimensions.get("window");


export const HomeStyle = StyleSheet.create({
    container: {
        flex: 1,
        width: width * 0.9,
        alignSelf: "center" 
    }
})