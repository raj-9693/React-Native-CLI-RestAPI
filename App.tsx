import { NavigationContainer } from "@react-navigation/native"
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import HomeScreen from "./Src/screens/HomeScreen"
import ApiScreen from "./Src/screens/ApiGet"



const App=()=>{
  const Stack=createNativeStackNavigator();
  return(

    <NavigationContainer>

      <Stack.Navigator initialRouteName="HomeScreen">
   
      <Stack.Screen 
      name="HomeScreen"
      component={HomeScreen}
      options={{headerShown:false}}


      />
       <Stack.Screen 
      name="ApiScreen"
      component={ApiScreen}
       options={{headerShown:false}}
      />

         
      </Stack.Navigator>
    </NavigationContainer>
  )
}
export default App;