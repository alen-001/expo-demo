import {StyleSheet,View,Pressable,Text} from 'react-native'
import FontAwesome from "@expo/vector-icons/FontAwesome"
type Props={
    label:string,
    theme?:'primary';
    onPress?:()=>void;
}
function Button({label,theme,onPress}:Props) {
  return (
    <View>

    </View>
  )
}

export default Button
