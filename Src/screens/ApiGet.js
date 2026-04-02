
import {View,Text, StyleSheet,FlatList} from 'react-native'
import React, { useEffect, useState } from "react";

import { getUsers } from "../api/useApi";

const ApiGet=()=>{
    const [users, setUsers] = useState([]);

    const fetchUsers = async () => {
    try {
      const data = await getUsers();
      console.log(data)

      setUsers(data.todos);
    } catch (error) {
      console.log("API Error:", error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);
  
return(
<View>
    <Text style={Styles.TodoText}>Todo Dummy API </Text>


    <View>
      <FlatList
        data={users}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={Styles.card}>
            <Text>{`UserId    = ${item.userId}`}</Text>
            <Text>{`completed = ${item.completed ? "Yes" : "No"}`}</Text>
            <Text>{`Todos     = ${item.todo}`}</Text>
          </View>
         
        )}
      />

    </View>
  



</View>
)
}
export default ApiGet;
const Styles=StyleSheet.create({
    contener:{
        flex:1,
    },
    TodoText:{
        fontSize:20,
        fontWeight:'800',
        alignSelf:'center',
        marginTop:10,

    },
    card:{
      backgroundColor:"#C4C4C4",
      borderColor:'blue',
      borderWidth:2,
      margin:12,
      borderRadius:10,
      padding:10,



    }
})