import { Link } from 'expo-router'
import { Text, View, StyleSheet, ImageSourcePropType } from 'react-native'
import { Image } from 'expo-image'
import * as ImagePicker from 'expo-image-picker'
import ImageViewer from '@/components/ImageViewer'
import Button from '@/components/Button'
import { useEffect,useState,useRef } from 'react'
import {captureRef} from 'react-native-view-shot'
import * as MediaLibrary from 'expo-media-library'
import IconButton from '@/components/IconButton'
import CircleButton from '@/components/CircleButton'
import EmojiPicker from '@/components/EmojiPicker'
import EmojiList from '@/components/EmojiList'
import EmojiSticker from '@/components/EmojiSticker'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
const PlaceholderImage = require('@/assets/images/background-image.png')
export default function Index() {
  const [permissionResponse, requestPermission] =MediaLibrary.usePermissions()
  useEffect(() => {
    if (permissionResponse?.granted === false) {
      requestPermission()
    }
  }, [])
  const imageRef=useRef<View>(null)
  const [selectedImage, setSelectedImage] = useState<string | undefined>()
  const [showAppOptions, setShowAppOptions] = useState<boolean>(false)
  const [isModalVisible, setIsModalVisible] = useState<boolean>(false)
  const [pickedEmoji, setPickedEmoji] = useState<
    ImageSourcePropType | undefined
  >()
  const pickImageAsync = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 1,
    })
    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri)
      console.log(result)
      setShowAppOptions(true)
    } else {
      alert('please select an image')
    }
  }
  const onReset = () => {
    setShowAppOptions(false)
  }
  const onAddSticker = () => {
    setIsModalVisible(true)
  }
  const onModalClose = () => {
    setIsModalVisible(false)
  }
  const onSaveImageAsync = async () => {
    try{
      const localUri=await captureRef(imageRef,{
        height:440,
        quality:1
      })
      await MediaLibrary.saveToLibraryAsync(localUri)
      if(localUri){
        alert('Saved to photo gallery!')
      }
    }catch(e){
      console.log(e)
    }

  }
  return (
    <GestureHandlerRootView style={styles.container}>
      <View style={styles.container}>
        <View style={styles.imageContainer}>
          <View ref={imageRef} collapsable={false}>
          <ImageViewer
            imgSource={selectedImage ? selectedImage : PlaceholderImage}
          ></ImageViewer>
          {pickedEmoji && (
            <EmojiSticker stickerSource={pickedEmoji} imageSize={40} />
          )}
          </View>
        </View>
        {showAppOptions ? (
          <View style={styles.optionsContainer}>
            <View style={styles.optionsRow}>
              <IconButton icon="refresh" label="Reset" onPress={onReset} />
              <CircleButton onPress={onAddSticker} />
              <IconButton
                icon="save-alt"
                label="Save"
                onPress={onSaveImageAsync}
              />
            </View>
          </View>
        ) : (
          <View style={styles.footerContainer}>
            <Button
              label="Choose a photo"
              onPress={pickImageAsync}
              theme="primary"
            />
            <Button
              label="Use this photo"
              onPress={() => setShowAppOptions(true)}
            />
          </View>
        )}
        <EmojiPicker isVisible={isModalVisible} onClose={onModalClose}>
          ️<EmojiList onSelect={setPickedEmoji} onCloseModal={onModalClose} />
        </EmojiPicker>
        {/* <Text style={styles.text}>Home Screen!</Text>
      <Link href="/about" style={styles.button}>Go to About screen</Link> */}
      </View>
    </GestureHandlerRootView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#25292e',
  },
  text: {
    color: '#fff',
  },
  button: {
    fontSize: 18,
    textDecorationLine: 'underline',
    color: '#ffbc1eff',
  },
  imageContainer: {
    flex: 1,
  },
  footerContainer: {
    flex: 1 / 3,
    alignItems: 'center',
  },
  optionsRow: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  optionsContainer: {
    position: 'absolute',
    bottom: 80,
  },
})
