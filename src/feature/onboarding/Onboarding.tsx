



import Button from '@/components/ui/button';
import { colors } from '@/styles/colors';
import { Image } from 'expo-image';
import { useRef, useState } from 'react';

import {
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';

const onboardingSteps = [
  {
    title: 'SubWatch',
    description: ['Every subscription.', 'Under Control.'],
    backgroundColor: colors.primary,
    Button: {
      title: 'Get Started',
      Icon: 'arrow-forward',
    },
  },
  {
    title: 'All your subscriptions in one place',
    description: 'Keep recurring payments organized, without the clutter.',
    backgroundColor: colors.surface,
    Button: {
      title: 'Next',
      Icon: 'arrow-forward',
     
     
    },
  },
  {
    title: 'Never miss a renewal',
    description: 'Know what is coming before your subscriptions renew.',
    backgroundColor: colors.surface,
    Button: {
      title: 'Next',
      Icon: 'arrow-forward',
      
    },
  },
  {
    title: 'See where your money goes',
    description: 'Understand monthly and yearly spending at a glance.',
    backgroundColor: colors.primary,
    Button: {
      title: 'Open dashboard',
    },
  },
];

const OnboardingFlow = () => {
  const { width } = useWindowDimensions();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [height, setHeight] = useState(0);

  const flatListRef = useRef<FlatList>(null);

  const handleNext = () => {
    if (currentIndex < onboardingSteps.length - 1) {
      flatListRef.current?.scrollToIndex({
        index: currentIndex + 1,
        animated: true,
      });
    } else {
      console.log('Navigate to dashboard');
    }
  };

  const handleScroll = (
    event: NativeSyntheticEvent<NativeScrollEvent>
  ) => {
    const index = Math.round(
      event.nativeEvent.contentOffset.x / width
    );

    setCurrentIndex(index);
  };

  const renderItem = ({ item, index }: any) => {
    const isPrimary = item.backgroundColor === colors.primary;

    return (
      <View
        style={[
          styles.slide,
          {
            width,
            height,
            backgroundColor: item.backgroundColor,
          },
        ]}
      >
        <Image
          source={require('../../../assets/images/logo.svg')}
          style={styles.logo}
          contentFit="contain"
        />

        <Text
          style={[
            styles.title,
            { color: isPrimary ? colors.background : colors.primary },
          ]}
        >
          {item.title}
        </Text>

        {Array.isArray(item.description) ? (
          item.description.map((description: string, i: number) => (
            <Text
              key={i}
              style={[
                styles.description,
                { color: isPrimary ? '#C0D7CD' : '#777' },
              ]}
            >
              {description}
            </Text>
          ))
        ) : (
          <Text
            style={[
              styles.description,
              { color: isPrimary ? '#C0D7CD' : '#777' },
            ]}
          >
            {item.description}
          </Text>
        )}

        <View style={styles.pagination}>
          {onboardingSteps.map((_, i) => (
            <View
              key={i}
              style={[
                styles.dot,
                currentIndex === i && styles.activeDot,
              ]}
            />
          ))}
        </View>

        <Button
          title={item.Button.title}
          icon={item.Button.Icon}
          iconPosition="right"
          variant="plain"
          style={[
            styles.button,
            {
              backgroundColor:
                item.Button.backgroundColor ?? colors.background,
            },
          ]}
          onPress={handleNext}
        />
      </View>
    );
  };

  return (
    <FlatList
      ref={flatListRef}
      style={styles.list}
      onLayout={(e) => setHeight(e.nativeEvent.layout.height)}
      data={onboardingSteps}
      renderItem={renderItem}
      keyExtractor={(_, index) => index.toString()}
      horizontal
      pagingEnabled
      showsHorizontalScrollIndicator={false}
      onMomentumScrollEnd={handleScroll}
      getItemLayout={(_, index) => ({
        length: width,
        offset: width * index,
        index,
      })}
    />
  );
};

export default OnboardingFlow;

const styles = StyleSheet.create({
  list: { flex: 1 },
  slide: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },

  logo: {
    width: 76,
    height: 76,
    marginBottom: 16,
  },

  title: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 20,
  },

  description: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: 10,
  },

  pagination: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 40,
    marginBottom: 20,
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#C0C0C0',
  },

  activeDot: {
    width: 24,
    backgroundColor: colors.primary,
  },

  button: {
    marginTop: 20,
    minWidth: 180,
  },
});
