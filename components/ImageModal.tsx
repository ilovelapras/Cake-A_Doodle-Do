import Banner from '@/components/Banner';
import Button from '@/components/Button';
import SearchBar from '@/components/SearchBar';
import { useState } from 'react';
import { FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import Modal from 'react-native-modal';

import HandleImage from '@/assets/images/Handle.svg'
import UploadIcon from '@/assets/images/upload-icon.svg'

// Mock data (kept the same)
const collectionCard = new Map([
  [1, { image: require('@/assets/images/collection-1.png'), title: 'Happy Birthday' }],
  [2, { image: require('@/assets/images/collection-1.png'), title: 'Happy Birthday' }],
  [3, { image: require('@/assets/images/collection-1.png'), title: 'Happy Birthday' }],
  [4, { image: require('@/assets/images/collection-1.png'), title: 'Happy Birthday' }],
  [5, { image: require('@/assets/images/collection-1.png'), title: 'Happy Birthday' }],
  [6, { image: require('@/assets/images/collection-1.png'), title: 'Happy Birthday' }],
  [7, { image: require('@/assets/images/collection-1.png'), title: 'Happy Birthday' }],
  [8, { image: require('@/assets/images/collection-1.png'), title: 'Happy Birthday' }],
]);

// Updated detailItems to include state for liked status
const detailItems = new Map([
  [1, { image: require('@/assets/images/collection-1.png'), liked: false }],
  [2, { image: require('@/assets/images/collection-1.png'), liked: true }],
  [3, { image: require('@/assets/images/collection-1.png'), liked: false }],
  [4, { image: require('@/assets/images/collection-1.png'), liked: false }],
  [5, { image: null, liked: false }], // Placeholder
  [6, { image: null, liked: false }], // Placeholder
  [7, { image: null, liked: false }], // Placeholder
  [8, { image: null, liked: false }], // Placeholder
  [9, { image: null, liked: false }], // Placeholder
  [10, { image: null, liked: false }], // Placeholder
]);

type Props = {
  modalVisible: boolean;
  setModalVisible: (visible: boolean) => void;
}

export default function ImageModal({ modalVisible, setModalVisible }: Props) {
  const [selectedCard, setSelectedCard] = useState<number | null>(null);
  // Add state for liked items
  const [likedItems, setLikedItems] = useState<Map<number, boolean>>(
    new Map(Array.from(detailItems).map(([id, item]) => [id, item.liked]))
  );
  // const dimensions = useWindowDimensions();

  const toggleModal = () => setModalVisible(!modalVisible);

  // Function to toggle star
  const toggleStar = (id: number) => {
    setLikedItems(prev => {
      const newLikedItems = new Map(prev);
      newLikedItems.set(id, !newLikedItems.get(id));
      return newLikedItems;
    });
  };

  // 1. We extract the top part into a render function or component
  const renderHeader = () => (
    <View style={styles.headerContainer}>
      <SearchBar defaultText="Search..." onSearch={() => { throw "Not implemented"; }} />
      <View>
        <Banner
          data={[
          ]}
          height={150}
        // width={393}
        />
      </View>

      <View style={styles.uploadImageView}>
        <Text style={styles.uploadTitle}>Make your own with AI</Text>
        <Button onPress={() => { throw "Not implemented"; }} style={styles.uploadButton}>
          <View style={styles.uploadButtonContainer}>
            <UploadIcon />
            <Text style={styles.uploadButtonText}>Upload or take an image</Text>
          </View>
        </Button>
      </View>

      <Text style={styles.collectionHeader}>Our collection</Text>
    </View>
  );

  const renderHeader2 = () => {
    return (
      <View style={styles.headerContainer}>
        <SearchBar defaultText="Search..." onSearch={() => { throw "Not implemented"; }} />
        <View style={styles.header2}>
          <Pressable onPress={() => setSelectedCard(null)}>
            <Image source={require('@/assets/images/return-icon.png')} />
          </Pressable>
          <Text style={styles.uploadTitle}>{collectionCard.get(selectedCard!)?.title}</Text>
        </View>
      </View>
    );
  }

  return (
    <Modal
      isVisible={modalVisible}
      onBackButtonPress={toggleModal}
      style={styles.modal}
      onSwipeComplete={toggleModal}
      onBackdropPress={toggleModal}
      swipeDirection={['down']}
      propagateSwipe={true} // Helps with scroll inside modal
    >
      <View style={styles.container}>
        {/* Handler stays outside so it doesn't scroll away immediately */}
        <HandleImage style={styles.handler} />

        {/* 2. FlatList is now the Main Wrapper */}
        {selectedCard === null ?
          <FlatList
            key={1}
            data={Array.from(collectionCard)}
            numColumns={2}
            keyExtractor={([id, _]) => id.toString()}

            // The top content goes here
            ListHeaderComponent={renderHeader}

            // Your grid Item
            renderItem={({ item }) => (
              <Pressable onPress={() => { setSelectedCard(item[0]) }} style={styles.collectionCard}>
                <Image source={item[1].image} style={styles.collectionImage} />
              </Pressable>
            )}

            // Layout Styling
            columnWrapperStyle={styles.collectionColumn}
            contentContainerStyle={[
              styles.listContent,
              // Applying your centering logic here
              // { paddingHorizontal: Math.max(0, dimensions.width / 2 - 196.5) }
            ]}
          /> :
          <FlatList
            key={2}
            data={Array.from(detailItems)}
            ListHeaderComponent={renderHeader2}
            renderItem={({ item }) => {
              const data = item[1];
              const itemId = item[0];
              const isLiked = likedItems.get(itemId) || false;
              return (
                <View style={styles.gridItemContainer}>
                  <Pressable style={[styles.circleFrame, !data.image && styles.placeholderCircle]} onPress={() => { throw "Not implemented"; }}>
                    {data.image && (
                      <Image source={data.image} style={styles.circleImage} resizeMode="cover" />
                    )}
                  </Pressable>
                  {/* Star Icon (Absolute Positioned) */}
                  <Pressable style={styles.starIconContainer} onPress={() => toggleStar(itemId)}>
                    <Text style={isLiked ? styles.starTextHighlighted : styles.starText}>{isLiked ? '★' : '☆'}</Text>
                    {/* Replace text with <Image source={starIcon} /> */}
                  </Pressable>
                </View>
              );

            }}
            keyExtractor={([id, _]) => id.toString()}
            contentContainerStyle={[
              styles.listContent,
              // Applying your centering logic here
              // { paddingHorizontal: Math.max(0, dimensions.width / 2 - 196.5) }
            ]}
            numColumns={3}
            columnWrapperStyle={styles.itemColumnWrapper}
          />
        }
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modal: {
    justifyContent: 'flex-end',
    margin: 0,
  },
  container: {
    backgroundColor: 'white',
    height: '90%',
    paddingTop: 10,
    borderTopLeftRadius: 20, // Added for better modal look
    borderTopRightRadius: 20,
    paddingHorizontal: '5%',
  },
  handler: {
    alignSelf: 'center',
    marginBottom: 10, // Reduced slightly
  },
  // Container for everything in the header to maintain your original gap
  headerContainer: {
    gap: 18,
    marginBottom: 20, // Space between header and list items
  },
  listContent: {
    paddingBottom: 40, // Add bottom padding so last items aren't cut off
  },
  uploadImageView: {
    gap: 13,
  },
  uploadButton: {
    width: '100%',
    paddingVertical: 8,
  },
  uploadButtonText: {
    color: 'white',
    lineHeight: 24,
    fontWeight: 'bold',
  },
  uploadButtonContainer: {
    gap: 28,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center', // Centered the content inside button
  },
  uploadTitle: {
    fontSize: 24,
    lineHeight: 24,
    fontWeight: 'bold',
  },
  collectionHeader: {
    fontSize: 24,
    lineHeight: 24,
    fontWeight: 'bold',
    marginTop: 10,
  },
  collectionCard: {
    borderRadius: 10,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    backgroundColor: 'white', // Required for shadow
    marginBottom: 30, // Gap between rows (replaces contentContainerStyle gap)
  },
  collectionColumn: {
    gap: 20, // Gap between columns
    justifyContent: 'space-between', // Changed to space-between for better grid
  },
  collectionImage: {
    borderRadius: 10,
  },
  header2: {
    flexDirection: 'row',
    gap: 15,
    alignContent: 'center',

  },
  detailTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 5,
  },
  detailTitleText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  itemColumnWrapper: {
    gap: 15, // Horizontal gap between circles
    justifyContent: 'flex-start', // Align left
    marginBottom: 20, // Vertical gap between rows
  },
  gridItemContainer: {
    flex: 1 / 3, // Approx 33% width
    aspectRatio: 1, // Keep it square
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative', // For the star icon
  },
  circleFrame: {
    width: '100%',
    height: '100%',
    borderRadius: 999, // Make it a circle
    overflow: 'hidden',
  },
  placeholderCircle: {
    backgroundColor: '#C4C4C4', // The grey placeholder color
  },
  circleImage: {
    width: '100%',
    height: '100%',
  },
  starIconContainer: {
    position: 'absolute',
    top: 0,
    right: -10,
    zIndex: 1,
  },
  starText: {
    fontSize: 20,
    color: '#555', // Grey star outline color
  },
  starTextHighlighted: {
    fontSize: 20,
    color: '#FFD700',
  }

} as const);