import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  ScrollView,
  StatusBar,
  ImageBackground
} from 'react-native';

const { width, height } = Dimensions.get('window');

const onboardingData = [
  {
    id: '1',
    title: 'Search for Naija Recipes',
    description: 'Discover the best flavours of Nigeria! Find, cook, and enjoy your favourite dishes, anytime, anywhere.',
    image: require('../assets/images/food1.png'), // Replace with your image path
    buttonText: 'Next',
    showSkip: true,
  },
  {
    id: '2',
    title: 'Cook with Knowledge',
    description: 'Explore the amazing flavours of Nigeria from Amala to Pounded yam. cook with knowledge.',
    image: require('../assets/images/food2.png'), // Replace with your image path
    buttonText: 'Next',
    showSkip: true,
  },
  {
    id: '3',
    title: 'Search for Naija Recipes',
    description: 'Discover the rich flavors of Nigeria from spicy jollof to soulful soups. Find, cook, and enjoy your favorite dishes, anytime, anywhere.',
    image: require('../assets/images/food2.png'), // Replace with your image path
    buttonText: 'Login',
    showSignup: true,
    showSkip: false,
  },
];

const OnboardingScreen = ({  }) => {
    const [useImage, setUseImage] = useState(true);
  const [currentStep, setCurrentStep] = useState(0);
  

  const handleNext = () => {
    if (currentStep < onboardingData.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Navigate to login
     // navigation.navigate('Login');
    }
  };

  const handleSkip = () => {
    // Navigate to login or main app
    //navigation.navigate('Login');
  };

  const handleSignup = () => {
    // Navigate to signup screen
    //navigation.navigate('Signup');
  };

  const currentItem = onboardingData[currentStep];

  return (
   
    <View style={styles.container}>
        {/* Background Layer */}
              {currentStep===2 ? (
                <ImageBackground
                  source={require('../assets/images/food3.jpeg')}
                  style={[{ flex: 1,  justifyContent: 'center' }, styles.backgroundImage]}
                  resizeMode="cover"
                >
                <View style={styles.overlay} />
                </ImageBackground>
              ) : (
                <View style={[styles.backgroundOverlay, { backgroundColor: '#fff' }]} />
              )}
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      
      <ScrollView 
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
        
      >
        {/* Image Section */}
        <View style={styles.imageContainer}>
          <Image source={currentItem.image} style={currentStep === 2 ? styles.noImage : styles.image} />
        </View>

        {/* Content Section */}
        <View style={styles.contentContainer}>
          {/* Pagination Dots */}
          <View style={styles.pagination}>
            {onboardingData.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.paginationDot,
                  index === currentStep ? styles.activeDot : styles.inactiveDot,
                ]}
              />
            ))}
          </View>

          {/* Title and Description */}
          <View style={styles.textContainer}>
            <Text style={currentStep === 2 ? styles.titleColor : styles.title}>{currentItem.title}</Text>
            <Text style={currentStep === 2 ? styles.dscColor : styles.description}>{currentItem.description}</Text>
          </View>

          {/* Buttons */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={handleNext}
            >
              <Text style={styles.primaryButtonText}>{currentItem.buttonText}</Text>
            </TouchableOpacity>

            {currentItem.showSignup && (
              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={handleSignup}
              >
                <Text style={styles.secondaryButtonText}>Sign up</Text>
              </TouchableOpacity>
            )}

            {currentItem.showSkip && (
              <TouchableOpacity onPress={handleSkip} style={styles.skipButton}>
                <Text style={styles.skipText}>Skip</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </ScrollView>
    </View>
  
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  backgroundImage: {
    ...StyleSheet.absoluteFillObject, 
    
  },
  overlay: {
    ...StyleSheet.absoluteFillObject, // covers entire background
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // black with 50% opacity
  },
  
  backgroundOverlay: {
    ...StyleSheet.absoluteFillObject, // makes it fill the container
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'space-between',
  },
  imageContainer: {
    flex: 0.55,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 60,
  },
  noImage: {
    display: 'none',
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 20,
    resizeMode: 'contain',
  },
  contentContainer: {
    flex: 0.45,
    marginTop: 50,
    paddingHorizontal: 30,
    paddingBottom: 40,
    justifyContent: 'space-between',
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
  },
  paginationDot: {
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: '#FF4444',
    width: 24,
  },
  inactiveDot: {
    backgroundColor: '#D9D9D9',
    width: 8,
  },
  textContainer: {
    marginBottom: 40,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color:  '#000000',
    textAlign: 'center',
    marginBottom: 15,
    lineHeight: 32,
  },
  titleColor:{
    color: '#ffffff',
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'left',
    marginBottom: 15,
    lineHeight: 32,
    
  },
  description: {
    fontSize: 16,
    color: '#000000',
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 10,
  },
  dscColor:{
    fontSize: 20,
    textAlign: 'left',
    lineHeight: 24,
    paddingHorizontal: 10,
    color: '#ffffff',
  },
  buttonContainer: {
    alignItems: 'center',
  },
  primaryButton: {
    backgroundColor: '#FF4444',
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 25,
    marginBottom: 15,
    width: '100%',
    alignItems: 'center',
    shadowColor: '#FF4444',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  secondaryButton: {
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.4)',
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 25,
    marginBottom: 20,
    width: '100%',
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '400',
  },
  skipButton: {
    borderColor: '#FF4444',
    borderWidth: 1,
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 25,
    marginBottom: 15,
    width: '100%',
    alignItems: 'center',
    shadowColor: '#FF4444',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  skipText: {
    color: '#D62828',
    fontSize: 16,
    textAlign: 'center',
  },
});

export default OnboardingScreen;