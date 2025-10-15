import { useState } from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    View,
    Text,
    TextInput,
    Pressable,
    Alert,
} from 'react-native';
import { useHeaderHeight } from '@react-navigation/elements';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { login, setSession } from '@/storage/useStore';

type Props = NativeStackScreenProps<any, 'Login'>;

export default function LoginPage({ navigation }: Props) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const headerHeight = useHeaderHeight(); // 0 se headerShown:false

    async function onLogin() {
        if (!email || !password) return Alert.alert('Atenção', 'Preencha e-mail e senha.');
        try {
            const user = await login(email, password);
            if (!user) return Alert.alert('Erro', 'Credenciais inválidas.');
            await setSession(user.email);
            navigation.replace('Users');
        } catch (e: any) {
            Alert.alert('Erro', e.message ?? 'Falha ao entrar');
        }
    }

    return (
        <KeyboardAvoidingView
            className="flex-1 bg-white"
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={Platform.OS === 'ios' ? headerHeight : 0}
        >
            <ScrollView
                keyboardShouldPersistTaps="handled"
                contentContainerStyle={{ flexGrow: 1 }}
            >
                <View className="flex-1 justify-center px-6">
                    <Text className="text-2xl font-semibold mb-6 text-center">Entrar</Text>

                    <Text className="mb-2">E-mail</Text>
                    <TextInput
                        className="border border-gray-300 rounded-xl px-4 py-3 mb-3"
                        autoCapitalize="none"
                        keyboardType="email-address"
                        value={email}
                        onChangeText={setEmail}
                        returnKeyType="next"
                        textContentType="username"
                    />

                    <Text className="mb-2">Senha</Text>
                    <TextInput
                        className="border border-gray-300 rounded-xl px-4 py-3 mb-6"
                        secureTextEntry
                        value={password}
                        onChangeText={setPassword}
                        returnKeyType="done"
                        textContentType="password"
                    />

                    <Pressable className="bg-black rounded-xl py-3 items-center mb-3" onPress={onLogin}>
                        <Text className="text-white font-medium">Entrar</Text>
                    </Pressable>

                    <Pressable className="items-center" onPress={() => navigation.navigate('AddUser')}>
                        <Text className="text-blue-600">Adicionar usuário</Text>
                    </Pressable>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}
