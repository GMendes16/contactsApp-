import { theme } from "@/theme";
import {
    Image,
    ImageProps,
    View,
    StyleSheet,
    Text,
    StyleProp,
    ViewStyle,
} from "react-native";

const variants = {
    size: {
        medium: { width: 54, height: 54, borderRadius: 27 },
        large: { width: 100, height: 100, borderRadius: 50 },
    },
    text: {
        medium: { fontSize: 24 },
        large: { fontSize: 32 },
    },
};

type Props = {
    name: string;
    image?: ImageProps | null;
    variant?: "medium" | "large";
    containerStyle?: StyleProp<ViewStyle>
};

export function Avatar({ image, name, variant = "medium", containerStyle }: Props) {

    const sizeStyle = variants.size[variant];
    const textStyle = variants.text[variant];

    return (
        <View style={[styles.container, sizeStyle, containerStyle]}>
            {image ? (
                <Image source={image} style={[styles.image, sizeStyle]} />
            ) : (
                <View style={[styles.letterContainer, sizeStyle]}>
                    <Text style={[styles.text, textStyle]}>
                        {name[0].toUpperCase()}
                    </Text>
                </View>
            )}
        </View>
    );
}

export const styles = StyleSheet.create({
    container: {
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: theme.colors.gray_100,

    },
    image: {

    },
    letterContainer: {
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: theme.colors.gray_100,
    },
    text: {
        color: theme.colors.black,
        fontFamily: theme.fontFamily.medium,
    },

});
