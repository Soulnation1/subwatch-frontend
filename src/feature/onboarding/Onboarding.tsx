import Button from '@/components/ui/button';
import { colors } from '@/styles/colors';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useState } from 'react';

import { StyleSheet, Text, View } from 'react-native';

import { useAccountStore } from "@/feature/onboarding/account-store";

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

const finishOnboarding = () => {
  useAccountStore.getState().completeOnboarding();
  router.replace('/signup');
};

const OnboardingFlow = () => {
  const handleSkipOnboarding = finishOnboarding;
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    if (currentIndex < onboardingSteps.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      finishOnboarding();
    }
  };

  const item: any = onboardingSteps[currentIndex];
  const index = currentIndex;
  const isPrimary = item.backgroundColor === colors.primary;

  return (
      <View
        style={[
          styles.slide,
          { backgroundColor: item.backgroundColor },
        ]}
      >
        {index > 0 && index < onboardingSteps.length - 1 && (
          <Button
            title="Skip"
            variant="plain"
            style={styles.skip}
            color={colors.textMuted}
            onPress={handleSkipOnboarding}
          />
        )}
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

export default OnboardingFlow;

const styles = StyleSheet.create({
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

  skip: {
    position: 'absolute',
    top: 40,
    right: 24,
  },
  button: {
    marginTop: 20,
    minWidth: 180,
  },
});
