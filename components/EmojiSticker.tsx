import { ImageSourcePropType, View } from 'react-native'
import { Gesture, GestureDetector } from 'react-native-gesture-handler'
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated'
type Props = {
  stickerSource: ImageSourcePropType
  imageSize: number
}
function EmojiSticker({ stickerSource, imageSize }: Props) {
  const scaleImage = useSharedValue(imageSize)
  const translateX = useSharedValue(0)
  const translateY = useSharedValue(0)
  const doubleTap = Gesture.Tap()
    .numberOfTaps(2)
    .onStart(() => {
      if (scaleImage.value !== imageSize * 2) {
        scaleImage.value = withSpring(imageSize * 2)
      } else {
        scaleImage.value = withSpring(scaleImage.value / 2)
      }
    })
  const imageStyle = useAnimatedStyle(() => {
    return {
      width: withSpring(scaleImage.value),
      height: withSpring(scaleImage.value),
    }
  })
  const drag=Gesture.Pan().onChange((e)=>{
    translateX.value+=e.changeX
    translateY.value+=e.changeY
  })
  const containerStyle=useAnimatedStyle(()=>{
    return{
      transform:[
        {translateX:withSpring(translateX.value)},
        {translateY:withSpring(translateY.value)}
      ]
    }
  })
  return (
    <GestureDetector gesture={drag}>
    <Animated.View style={[containerStyle,{ top: -350 }]}>
      <GestureDetector gesture={doubleTap}>
        <Animated.Image
          source={stickerSource}
          style={[
            imageStyle,
            {
              width: imageSize,
              height: imageSize,
            },
          ]}
          resizeMode="contain"
        ></Animated.Image>
      </GestureDetector>
    </Animated.View>
    </GestureDetector>
  )
}

export default EmojiSticker
