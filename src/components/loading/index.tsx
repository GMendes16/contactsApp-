import { theme } from "@/theme";
import {
    StyleSheet,
    ActivityIndicator
} from "react-native";

export function Loading() {
    return (
        <ActivityIndicator style={styles.loading} color={theme.colors.blue} />
    )
}


export const styles = StyleSheet.create({
    loading: {
        flex: 1,
        justifyContent: 'center',
        alignContent: 'center',
    },

})