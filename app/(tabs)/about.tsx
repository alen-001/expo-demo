import { Link } from "expo-router";
import {Text, View, StyleSheet} from "react-native";

function AboutScreen() {
  return (
    <View style={styles.container}>
        <Text style={styles.text}>This is the About Screen</Text>

    </View>
  )
}
const styles = StyleSheet.create({
    text:{
        color:"#fff",
    },
    container:{
        flex:1,
        backgroundColor:"#25292e",
        justifyContent:"center",
        alignItems:"center"
    }
})
export default AboutScreen
