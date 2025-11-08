import { theme } from "@/theme"
import {
    View,
    StyleSheet,
    Text,
    ImageProps,
    TouchableOpacity,
    TouchableOpacityProps,
} from "react-native"
import { Avatar } from "@/components/avatar"

export type ContactsProps = {
    id: string,
    name: string,
    image?: ImageProps,
}

type Props = TouchableOpacityProps & {
    contacts: ContactsProps,
}

export function Contacts({ contacts, ...rest }: Props) {
    return (
        <TouchableOpacity style={styles.container} {...rest}>
            <Avatar
                name={contacts.name}
                image={contacts.image}
                variant="medium"
            />
            <Text style={styles.name}>{contacts.name}</Text>
        </TouchableOpacity>
    );
}

export const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
    },
    name: {
        color: theme.colors.black,
        fontFamily: theme.fontFamily.medium,
        fontSize: 18,
        marginLeft: 12,
    },
});
