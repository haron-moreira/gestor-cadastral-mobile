import { useState } from 'react';
import { View, Text, TextInput, Pressable, Alert } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { addUser } from '@/storage/useStore';

type Props = NativeStackScreenProps<any, 'AddUser'>;

export default function AddUserPage({ navigation }: Props) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    async function onSave() {
        if (!name || !email || !password) return Alert.alert('Atenção', 'Preencha todos os campos.');
        try {
            await addUser(name, email, password);
            Alert.alert('Sucesso', 'Usuário cadastrado!');
            navigation.goBack();
        } catch (e: any) {
            Alert.alert('Erro', e.message ?? 'Falha ao cadastrar');
        }
    }

    return (
        <View className="flex-1 px-6 py-6 bg-white">
            <Text className="text-2xl font-semibold mb-6 text-center">Adicionar usuário</Text>

            <Text className="mb-2">Nome</Text>
            <TextInput className="border border-gray-300 rounded-xl px-4 py-3 mb-3" value={name} onChangeText={setName} />

            <Text className="mb-2">E-mail</Text>
            <TextInput
                className="border border-gray-300 rounded-xl px-4 py-3 mb-3"
                autoCapitalize="none"
                keyboardType="email-address"
                value={email}
                onChangeText={setEmail}
            />

            <Text className="mb-2">Senha</Text>
            <TextInput
                className="border border-gray-300 rounded-xl px-4 py-3 mb-6"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
            />

            <Pressable className="bg-black rounded-xl py-3 items-center" onPress={onSave}>
                <Text className="text-white font-medium">Salvar</Text>
            </Pressable>
        </View>
    );
}
