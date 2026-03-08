import AddToCart from "@/assets/images/AddToCartButton.svg";
import ExportButton from "@/assets/images/ExportButton.svg";
import BackButton from "@/assets/images/GoBackButton.svg";
import { Image, Modal, View } from "react-native";

interface SubmitModalProps {
    modalVisible: boolean;
    setModalVisible: (visible: boolean) => void;
}

const SubmitModal = ({modalVisible, setModalVisible}: SubmitModalProps) => {

    return (
        <Modal
        // style={{paddingTop: 500}}
        animationType="slide"
        visible={modalVisible}
        backdropColor="#454545"
        onRequestClose={() => {
        setModalVisible(!modalVisible);
          }}
        
        >
            <View  style={{justifyContent: 'center', alignItems: 'center', height:"90%", position:'absolute', bottom:0}}>
            <Image source={require('@/assets/images/Yum.png')} />
            <Image source={require('@/assets/images/PhotoFrame.png')} />

            <View style = {{ flex:1, flexDirection: 'row', justifyContent: 'space-evenly', alignItems: 'center'}}>
            <BackButton onPress={()=> setModalVisible(!modalVisible)}/>
            <AddToCart />
            <ExportButton/>
            </View>
            </View>

        </Modal>
    )
}

export default SubmitModal;