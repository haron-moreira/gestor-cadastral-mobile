import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginPage from '@/pages/Login';
import AddUserPage from '@/pages/CadastroPage';
import UsersListPage from '@/pages/Home';
import './global.css';

const Stack = createNativeStackNavigator();

export default function App() {
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="Login" screenOptions={{ headerTitleAlign: 'center' }}>
                <Stack.Screen name="Login" component={LoginPage} options={{ headerShown: false }} />
                <Stack.Screen name="AddUser" component={AddUserPage} options={{ title: 'Adicionar usuário' }} />
                <Stack.Screen name="Users" component={UsersListPage} options={{ title: 'Usuários' }} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
