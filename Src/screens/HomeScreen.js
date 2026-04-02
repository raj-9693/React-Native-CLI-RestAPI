import { View,Text, Button, StyleSheet, TouchableOpacity } from "react-native";

const HomeScreen=({ navigation })=>{

    const handlePress = () => {
        navigation.navigate("ApiScreen")
        console.log("Button Pressed!");
  };

    return(
<View style={Styles.contener}>

    <Text  style={Styles.ApiText}>Api Implement </Text>

    

        <TouchableOpacity 
        style={Styles.button} 
        onPress={handlePress}
        activeOpacity={0.7} // दबाने पर कितना हल्का होगा
      >
        <Text style={Styles.buttonText}>API GET </Text>
      </TouchableOpacity>

</View>
    )
}
export default HomeScreen;

const Styles=StyleSheet.create({
    contener:{
        flex:1,
    },
    ApiText:{
        marginTop:20,
        fontSize:26,
        fontWeight:'700',
        alignSelf:'center'

    },
    button: {
    backgroundColor: '#007AFF', // बटन का रंग
    paddingVertical: 12,
    paddingHorizontal: 25,
    margin:20,
    borderRadius: 10,
    elevation: 3, // Android के लिए शैडो
    shadowColor: '#000', // iOS के लिए शैडो
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
