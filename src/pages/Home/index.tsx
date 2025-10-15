import { useEffect, useState } from 'react';
import { View, Text, FlatList, Pressable } from 'react-native';
import { listUsers, clearSession } from '@/storage/useStore';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

type Props = NativeStackScreenProps<any, 'Users'>;

export default function UsersListPage({ navigation }: Props) {
    const [data, setData] = useState<{ name: string; email: string }[]>([]);

    async function load() {
        const users = await listUsers();
        setData(users.map(u => ({ name: u.name, email: u.email })));
    }

    useEffect(() => {
        const unsub = navigation.addListener('focus', load);
        return unsub;
    }, [navigation]);

    return (
        <View className="flex-1 bg-white">
            <View className="flex-row items-center justify-between px-4 py-3 border-b border-gray-200">
                <Text className="text-lg font-semibold">Usuários</Text>
                <View className="flex-row gap-3">
                    <Pressable className="px-3 py-2 rounded-lg bg-gray-100" onPress={() => navigation.navigate('AddUser')}>
                        <Text className="text-gray-800">Adicionar</Text>
                    </Pressable>
                    <Pressable
                        className="px-3 py-2 rounded-lg bg-red-500"
                        onPress={async () => {
                            await clearSession();
                            navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
                        }}
                    >
                        <Text className="text-white">Sair</Text>
                    </Pressable>
                </View>
            </View>

            <FlatList
                data={data}
                keyExtractor={item => item.email}
                contentContainerClassName="px-4 py-3"
                ItemSeparatorComponent={() => <View className="h-[1px] bg-gray-200" />}
                renderItem={({ item }) => (
                    <View className="py-3">
                        <Text className="text-base font-medium">{item.name}</Text>
                        <Text className="text-gray-500">{item.email}</Text>
                    </View>
                )}
                ListEmptyComponent={
                    <View className="flex-1 items-center justify-center py-16">
                        <Text className="text-gray-500">Nenhum usuário ainda.</Text>
                    </View>
                }
            />
        </View>
    );
}
