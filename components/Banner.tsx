import React, { useState } from 'react';
import { Dimensions, Image, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import Carousel from 'react-native-reanimated-carousel';

const BannerCarousel = ({ 
  data = [],
  height = 200,
  width, // We will make this mandatory or default to screen width
  autoPlay = true,
  activeDotColor = '#3B82F6',
  inactiveDotColor = '#FFFFFF',
  onPressItem,
}: {
  data?: (string | number)[];
  height?: number;
  width?: number; // Make sure to pass this from parent!
  autoPlay?: boolean;
  activeDotColor?: string;
  inactiveDotColor?: string;
  onPressItem?: (item: string | number, index: number) => void;
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const windowWidth = useWindowDimensions().width;

  // Final width calculation: Use passed width, otherwise fallback to full screen
  const finalWidth = width || windowWidth;

  return (
    // 1. Remove flex: 1. Use explicit dimensions.
    <View style={[styles.container, { width: finalWidth, height }]}>
      <Carousel
        loop={true}
        width={finalWidth}
        height={height}
        autoPlay={autoPlay}
        data={data}
        scrollAnimationDuration={2000} // Speed up slightly (4000 is very slow)
        onSnapToItem={(index) => setActiveIndex(index)}
        renderItem={({ item, index }) => (
          <Pressable 
            style={{ flex: 1 }} 
            onPress={() => onPressItem && onPressItem(item, index)}
          >
            <Image 
              source={typeof item === 'string' ? { uri: item } : item} 
              // 2. Ensure resizeMode covers the area without distortion
              style={styles.image} 
            />
          </Pressable>
        )}
      />

      <View style={styles.paginationContainer}>
        {data.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              { 
                backgroundColor: index === activeIndex ? activeDotColor : inactiveDotColor,
                width: index === activeIndex ? 12 : 8 
              }
            ]}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // 3. Center the carousel within the parent view
    alignSelf: 'center', 
    borderRadius: 16,
    overflow: 'hidden',
    marginVertical: 10,
  },
  image: {
    width: '100%',
    height: '100%',
    // 'cover' crops to fill. 'contain' shows full image with bars.
    // stick with 'cover' for banners usually.
    resizeMode: 'cover', 
  },
  paginationContainer: {
    position: 'absolute',
    bottom: 12,
    flexDirection: 'row',
    alignSelf: 'center',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 1.41,
    elevation: 2,
  },
});

export default BannerCarousel;