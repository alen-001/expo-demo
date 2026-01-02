import { Link } from "expo-router";
import { Text, View,StyleSheet } from "react-native";
import {Image} from 'expo-image'
import * as ImagePicker from "expo-image-picker"
import ImageViewer from "@/components/ImageViewer";

const PlaceholderImage =require('@/assets/images/background-image.png');
export default function Index() {
  const pickImageAsync= async ()=>{
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes:['images'],
      allowsEditing:true,
      quality:1,
    })
    if(!result.canceled){
      console.log(result)
    }else{
      alert("please select an image")
    }
  }
  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <ImageViewer imgSource={PlaceholderImage}></ImageViewer>
      </View>
      <Text style={styles.text}>Home Screen!</Text>
      <Link href="/about" style={styles.button}>Go to About screen</Link>
    </View>
  );
}


const styles =StyleSheet.create({
  container:{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor:"#25292e",
  },
  text:{
      color:"#fff"
  },
  button:{
        fontSize:18,
        textDecorationLine:"underline",
        color:"#ffbc1eff"
    },
  imageContainer:{
    flex:1
  }
})
