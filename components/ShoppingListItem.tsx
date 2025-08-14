import { View, Text, TouchableOpacity, Alert, StyleSheet, Pressable } from 'react-native';
import React from 'react';
import { theme } from '../theme';
import AntDesign from "@expo/vector-icons/AntDesign";
import Entypo from "@expo/vector-icons/Entypo";

type Props={
    name:string;
    isCompleted?: boolean; 
    onDelete:() =>void;
    onToggleComplete: () => void;

}

const ShoppingListItem = ({name ,isCompleted, onDelete, onToggleComplete}:Props) => {
  const handleDelete = () => {
    Alert.alert(
      `Are you sure you want to delete ${name}?`,
      "Do you really want to delete this item?",
      [
        {
          text: "Yes",
          onPress: ()=> onDelete(),
          style: "destructive"
        },
        {
          text: "Cancel",
          style: "cancel",
        }
      ]
    );
  };

  return (
    <Pressable style={[
        styles.itemContainer, 
        isCompleted? styles.completedContainer: undefined,
        ]}
        onPress={onToggleComplete}
        >
        <View style ={styles.row}>
          
          <Entypo name={
            isCompleted? "check" : "circle"} 
            size={24} 
          color={isCompleted? theme.colorGrey:theme.colorCerulean}/>

          <Text style={[
            styles.itemText,  
            isCompleted? styles.completedText : undefined]}
            >{name}</Text>
        </View>
        <TouchableOpacity
            onPress={handleDelete}
            activeOpacity={0.8}
        >
            <AntDesign
                name="closecircle"
                size={24}
                color={isCompleted ? theme.colorGrey : theme.colorRed}
            />
        </TouchableOpacity>
      </Pressable>
  );
};

const styles = StyleSheet.create({

  itemContainer: {
    borderBottomWidth: 1,
    borderBottomColor: theme.colorCerulean,
    paddingHorizontal: 8,
    paddingVertical: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  completedContainer:{
    backgroundColor:theme.colorLightGrey,
    borderBottomColor:theme.colorLightGrey,
  },
  itemText: {
    fontSize: 18,
    fontWeight: "200",
    flex:1
  },
  completedText:{
    textDecorationLine:"line-through",
    textDecorationColor: theme.colorLightGrey,
    color: theme.colorGrey,
  },
  row:{
    flexDirection:"row",
    gap:8,
    flex:1,
  }
});


export default ShoppingListItem;
