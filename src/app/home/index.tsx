import { Input } from "@/components/input";
import { Feather } from "@expo/vector-icons";
import { useState, useEffect, useRef } from "react";
import { theme } from "@/theme";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Alert,
    SectionList
} from "react-native";
import { Contacts as ContactsItem, ContactsProps } from "@/components/contacts";
import * as Contacts from 'expo-contacts';
import { Avatar } from "@/components/avatar";
import { Modalize } from 'react-native-modalize';

import {
    BottomSheetModal,
    BottomSheetModalProvider,
} from '@gorhom/bottom-sheet'
import BottomSheet from "@gorhom/bottom-sheet"

type SectionListProps = {
    title: string,
    data: ContactsProps[]
};

export function Home() {
    const [name, setName] = useState("");
    const [contacts, setContacts] = useState<SectionListProps[]>([]);
    const [selectedContact, setSelectedContact] = useState<ContactsProps | null>(null);
    const [contact, setContact] = useState<Contacts.Contact>()

    const modalRef = useRef<Modalize>(null);

    const handleModalOpen = () => modalRef.current?.open();

    async function handleOpenDetails(id: string) {
        const foundContact = contacts
            .flatMap(section => section.data)
            .find(contact => contact.id === id);

        const response = await Contacts.getContactByIdAsync(id)
        setContact(response)

        handleModalOpen()


        if (foundContact) {
            setSelectedContact(foundContact);
            handleModalOpen();
        }
    }

    async function fetchContacts() {
        try {
            const { status } = await Contacts.requestPermissionsAsync();

            if (status === Contacts.PermissionStatus.GRANTED) {
                const { data } = await Contacts.getContactsAsync({
                    name: name,
                    sort: 'firstName'
                });

                const list = data.map((contact) => ({
                    id: contact.id ?? String(Math.random()),
                    name: contact.name ?? "Sem Nome",
                    image: contact.imageAvailable ? contact.image : undefined
                }))
                    .reduce<SectionListProps[]>((acc, item) => {
                        const firstLetter = item.name.charAt(0).toUpperCase();
                        const existingEntry = acc.find((entry) => entry.title === firstLetter);

                        if (existingEntry) {
                            existingEntry.data.push(item);
                        } else {
                            acc.push({ title: firstLetter, data: [item] });
                        }

                        return acc;
                    }, [])
                    .sort((a, b) => a.title.localeCompare(b.title));

                setContacts(list);
                setContact(data[0])
            }

        } catch (error) {
            console.log(error);
            Alert.alert("Erro ao carregar contatos");
        }
    }

    useEffect(() => {
        fetchContacts();
    }, [name]);

    const openModal = () => {
        modalRef.current?.open();
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Input style={styles.input}>
                    <Feather
                        name="search"
                        size={16}
                        color={theme.colors.gray_300} />

                    <Input.Field
                        placeholder="Pesquisar pelo nome..."
                        onChangeText={setName}
                        value={name}
                    />
                    <TouchableOpacity onPress={() => setName("")} activeOpacity={0}>
                        <Feather
                            name="x"
                            size={16}
                            color={theme.colors.gray_300}
                        />
                    </TouchableOpacity>
                </Input>
            </View>

            <SectionList
                sections={contacts}
                keyExtractor={(item) => String(item.id)}
                renderItem={({ item }) => (
                    <ContactsItem
                        contacts={item}
                        onPress={() => {
                            if (item?.id) {
                                handleOpenDetails(item.id);
                            } else {
                                console.warn("Contato sem ID:", item);
                            }
                        }}
                    />
                )}
                renderSectionHeader={({ section }) => (
                    <Text style={styles.section}>{section.title}</Text>
                )}
                contentContainerStyle={styles.contentList}
                showsVerticalScrollIndicator={false}
                ItemSeparatorComponent={() => <View style={styles.separator} />}
            />


            {contact?.phoneNumbers && (
                <Modalize
                    ref={modalRef}
                    snapPoint={284}
                    modalHeight={400}
                    //modalStyle={styles.Modalize}
                    handleStyle={{
                        backgroundColor: theme.colors.black,
                        width: 40,
                        height: 4,
                        borderRadius: 4,
                        alignSelf: 'center',
                        marginTop: 8,
                    }}
                >


                    <TouchableOpacity
                        onPress={openModal}
                        style={{ alignSelf: 'center', marginBottom: 20 }}>
                        <Avatar name={contact.name} image={contact.image} containerStyle={styles.image} />
                        <View style={styles.handleContent}>
                            <Text style={styles.contactName}>{contact?.name}</Text>

                            <View style={styles.phoneNumber}>
                                <Feather name="phone" size={18} color={theme.colors.blue} />
                                <Text style={styles.phone}>{contact?.phoneNumbers[0].number}</Text>

                            </View>

                        </View>
                    </TouchableOpacity>

                </Modalize>
            )}
        </View>
    );
}

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.gray_200,
    },
    header: {
        width: "100%",
        height: 132,
        backgroundColor: theme.colors.blue,
        justifyContent: "flex-end",
        paddingHorizontal: 24,
        zIndex: 1,
    },
    input: {
        marginBottom: -27,
    },
    section: {
        fontSize: 18,
        fontFamily: theme.fontFamily.bold,
        backgroundColor: theme.colors.blue,
        width: 34,
        color: theme.colors.white,
        textAlign: 'center',
        textAlignVertical: 'center',
        borderRadius: 12,
        marginTop: 32,
    },
    contentList: {
        padding: 24,
        gap: 12,
        paddingTop: 64,
    },
    separator: {
        width: "100%",
        height: 1,
        backgroundColor: theme.colors.gray_400,
        marginTop: 12,
    }, handleContent: {
        backgroundColor: theme.colors.gray_100,
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
        paddingTop: 64,
        paddingHorizontal: 24,
        paddingBottom: 32,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 5,
    },

    image: {
        marginBottom: -50,
        zIndex: 10,
        alignSelf: 'center',
    },

    contactName: {
        fontSize: 24,
        fontFamily: theme.fontFamily.bold,
        color: theme.colors.black,
        marginBottom: 16,
    },

    phoneNumber: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingVertical: 8,
        paddingHorizontal: 16,
        backgroundColor: theme.colors.gray_300,
        borderRadius: 12,
    },
    phone: {
        fontSize: 16,
        fontFamily: theme.fontFamily.medium,
        color: theme.colors.black,
    },
    Modalize: {
        backgroundColor: "transparent",
    }

});
