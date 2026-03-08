import CartIcon from '@/assets/images/cartIcon.svg';
import AccountsIcon from '@/assets/images/person.svg';
import SliceCakeIcon from '@/assets/images/sliceCake.svg';
import { CartProvider } from '@/contexts/CartContext';
import { Tabs } from 'expo-router';
import { StyleSheet } from 'react-native';
// Defining the layout of the custom tab navigator
export default function Layout() {
  return (
    <CartProvider>
      <Tabs screenOptions={{ tabBarShowLabel: false, headerShown: false, tabBarItemStyle: { flexDirection: 'row', alignItems: "flex-end", justifyContent: "center" } }}>
        <Tabs.Screen
          name="cart"
          options={{
            title: 'cart',
            tabBarIcon: ({ focused }) => focused ? <CartIcon width={40} height={40} /> : <CartIcon />
          }}
        />
        <Tabs.Screen
          name="create"
          options={{
            title: 'Create',
            tabBarIcon: ({ focused }) => focused ? <SliceCakeIcon width={40} height={40} /> : <SliceCakeIcon />,
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: 'Profile',
            tabBarIcon: ({ focused }) => focused ? <AccountsIcon width={40} height={40} /> : <AccountsIcon />,
          }}
        />
        <Tabs.Screen
          name="index"
          options={{
            href: null,
          }}
        />
      </Tabs>
    </CartProvider>
  )
}
// const j: BottomTabNavigationOptions | ((props: {
//   route: RouteProp<ParamListBase, string>;
//   navigation: BottomTabNavigationProp<ParamListBase, string, undefined>;
//   theme: ReactNavigation.Theme;
// }) => BottomTabNavigationOptions) = ({ route }) => ({
//   tabBarIcon: ({ focused, color, size }) => {
//     if (route.name === 'create') {
//       return <SliceCakeIcon />
//     } else if (route.name === 'cart') {
//       return <CartIcon />
//     }
//     return <AccountsIcon />;
//   },
//   tabBarShowLabel: false,
//   headerShown: false,
// })


const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 10

  }
});