import { theme } from "@/theme"
import {
    View,
    StyleSheet,
    TextInput,
    ViewProps,
    TextInputProps,
} from "react-native"

function Input({ children, style }: ViewProps) {
    return <View
        style={[styles.container, style]}>
        {children}
    </View>
}

function Field({ ...rest }: TextInputProps) {
    return (
        <TextInput
            style={styles.input}
            placeholderTextColor={theme.colors.gray_300}
            {...rest}
        />
    )
}


Input.Field = Field

export { Input }


const styles = StyleSheet.create({
    container: {
        width: "100%",
        backgroundColor: theme.colors.gray_100,
        borderRadius: 18,
        height: 48,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        gap: 8,
        borderColor: theme.colors.blue,
        borderWidth: 2,
    },
    input: {
        flex: 1,
        color: theme.colors.black,
        fontSize: 16,
        fontFamily: theme.fontFamily.regular,
    },
})