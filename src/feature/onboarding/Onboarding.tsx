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
  },
];

// Onboarding runs before login, so it uses fixed brand colours, not the user's theme.
const WHITE = '#FFFFFF';
const MINT = '#C0D7CD';

const finishOnboarding = (href: '/signup' | '/login' = '/signup') => {
  useAccountStore.getState().completeOnboarding();
  router.replace(href);
};

const OnboardingFlow = () => {
  const handleSkipOnboarding = () => finishOnboarding();
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    if (currentIndex < onboardingSteps.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const item: any = onboardingSteps[currentIndex];
  const index = currentIndex;
  const isLast = index === onboardingSteps.length - 1;
  const isPrimary = item.backgroundColor === colors.primary;

  return (
      <View
        style={[
          styles.slide,
          { backgroundColor: item.backgroundColor },
        ]}
      >
        {index > 0 && !isLast && (
          <Button
            title="Skip"
            variant="plain"
            style={styles.skip}
            color={colors.primary}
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
            { color: isPrimary ? WHITE : colors.primary },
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
                { color: isPrimary ? MINT : '#777' },
              ]}
            >
              {description}
            </Text>
          ))
        ) : (
          <Text
            style={[
              styles.description,
              { color: isPrimary ? MINT : '#777' },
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
                { backgroundColor: isPrimary ? 'rgba(255,255,255,0.4)' : '#C0C0C0' },
                currentIndex === i && styles.activeDot,
                currentIndex === i && { backgroundColor: isPrimary ? WHITE : colors.primary },
              ]}
            />
          ))}
        </View>

        {isLast ? (
          <View style={styles.actions}>
            <Button
              title="Sign up"
              icon="arrow-forward"
              iconPosition="right"
              variant="plain"
              color={colors.primary}
              style={[styles.actionButton, { backgroundColor: WHITE }]}
              onPress={() => finishOnboarding('/signup')}
            />
            <Button
              title="Sign in"
              icon="arrow-forward"
              iconPosition="right"
              variant="plain"
              color={WHITE}
              style={[styles.actionButton, styles.secondaryButton]}
              onPress={() => finishOnboarding('/login')}
            />
          </View>
        ) : (
          <Button
            title={item.Button.title}
            icon={item.Button.Icon}
            iconPosition="right"
            variant="plain"
            color={isPrimary ? colors.primary : WHITE}
            style={[
              styles.button,
              { backgroundColor: isPrimary ? WHITE : colors.primary },
            ]}
            onPress={handleNext}
          />
        )}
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
  },

  activeDot: {
    width: 24,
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
  actions: {
    width: '100%',
    maxWidth: 320,
    gap: 12,
    marginTop: 20,
  },
  actionButton: {
    width: '100%',
  },
  secondaryButton: {
    borderWidth: 1.5,
    borderColor: WHITE,
  },
});
