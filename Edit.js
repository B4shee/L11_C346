import React, { useState } from "react";
import { View, Text, Button, TextInput } from "react-native";
import { datasource } from "./Data";

const Edit = ({ navigation, route }) => {
    const [letter, setLetter] = useState(route.params.key);

    const getSectionIndex = () => (type === "Vowels" ? 0 : 1);

    return (
        <View style={{ marginTop: 30, paddingHorizontal: 16 }}>
            <Text>Letter:</Text>
            <TextInput
                value={letter}
                maxLength={1}
                style={{ borderWidth: 1, padding: 8, marginTop: 6, marginBottom: 16 }}
                onChangeText={(text) => setLetter(text)}
            />

            <View style={{ flexDirection: "row", justifyContent: "space-between", gap: 12 }}>
                <View style={{margin:10, flex: 1 }}>
                    <Button
                        title="Save"
                        onPress={() => {
                           let indexnum = 1
                            if (route.params.type=="Vowels") {
                                indexnum = 0;
                            }
                            datasource[indexnum].data[route.params.key].key = letter;
                            navigation.navigate("Home");
                        }}
                    />
                </View>

                <View style={{ flex: 1 }}>
                    <Button title='Delete' onPress={() => {
                        let indexnum = 1;
                        if (route.params.type === "Vowels") {
                            indexnum = 0;
                        }
                        Alert.alert('Confirm Delete', 'Are you sure?', [
                            {
                                text: 'Yes', onPress: () => {
                                    datasource[indexnum].data.splice(route.params.index, 1);
                                    navigation.navigate('Home');
                                }
                            },
                            {text: 'No'}
                        ]);
                    }} />
                </View>
            </View>
        </View>
    );
};

export default Edit;