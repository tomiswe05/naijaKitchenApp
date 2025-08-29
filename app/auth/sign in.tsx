import { Text, View, StyleSheet ,SafeAreaView, Image, TextInput, TouchableOpacity} from "react-native";

export default function Index() {
  
  return (
    <SafeAreaView style={styles.container}>
      {/** Logo Section */}
      <View style={styles.logo}>
        <Image
          source={require('../../assets/images/NaijaKitchen.png')}
          style={{ width: 100, height: 50 }}
          resizeMode="contain"
        />
      </View>

      {/** Welcome Section */}
       <View style={styles.textContainer}>
        <Text style={styles.signText}>Sign In</Text>
        <Text style={styles.welcomeText}>Welcome, Create An Account</Text>   
       </View>

      {/** Sign In Form Section */}
       <View style={styles.form}>
        {/** Email */}
         <Text style={styles.label}>Email or Username</Text>
         <TextInput placeholder="Email or Username" 
         style={styles.input} 
         placeholderTextColor="#888"/>

         {/** Password */}
         <Text style={styles.label}>Password</Text>
         <TextInput 
         placeholder="Password" 
         style={styles.input} 
         placeholderTextColor="#888"
         secureTextEntry />

          {/** Password */}
         <Text style={styles.label}>Confirm Password</Text>
         <TextInput 
         placeholder="Confirm Password" 
         style={styles.input} 
         placeholderTextColor="#888"
         secureTextEntry />

        {/** Forgot Password Section */}
         <Text style={styles.forgotPassword}>Forgot Password?</Text>

         {/** Sign In Button */}
         <TouchableOpacity onPress={() => alert('Button Pressed!')} style={styles.button}>
             <Text style={styles.text}>Sign In</Text>
         </TouchableOpacity>
       </View>

         {/** Divider Section */}
        <View style={{ marginTop: 5, alignItems: 'center' }}>
          <View style={{ width: '100%', height: 1, backgroundColor: '#ccc' }}></View>
          <Text style={{ marginVertical: 10 }}>or continue with</Text>
        </View>

        {/** Google Sign In Section */}
        <View style={styles.googleBtn}>
          <Image source={require('../../assets/images/google.png')} style={{ width: 24, height: 24 }} />
          <Text style={{ marginLeft: 8 }}>Google</Text>
        </View>

        <Text style={{ marginVertical: 10, textAlign: 'center', fontWeight: 'bold' }}>Already have an account? Sign In</Text>

    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    
  },
  logo:{
    display: 'flex',
    alignItems: 'flex-end',
    marginRight: 10,
    marginTop: 0,
    
   
  },
  textContainer:{
    marginLeft:25,
   
  },
  signText :{
    fontWeight: 'bold',
    fontSize: 40,
    marginBottom: 12,
  },
  welcomeText: {
    fontSize: 20,
    color: '#666',
  },
  form:{
    marginTop: 20,
    display: 'flex',
    marginLeft:25,
    marginRight:25,
    paddingTop: 20,
  },
  label:{
    fontWeight: 'bold',
    fontSize: 20,
    marginBottom: 8,
    //marginLeft: 25,
    
    
  },
  input:{
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 4,
    padding: 10,
    marginBottom: 12,
    width: '95%',
    height: 48,
    //marginLeft: 25,
    marginTop: 8,
  },
  forgotPassword:{
    marginTop: 12,
    marginBottom: 12,
    textAlign: 'right',
    marginRight: 25,
    fontSize: 20,
    fontWeight: 500,
    color: '#D62828',
  },
  button:{
    backgroundColor: '#D62828',
    borderRadius: 4,
    padding: 12,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 25,
    //marginLeft: 25,
    height: 48,
    width: '95%',
  },
  text:{
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  googleBtn:{
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 4,
    marginLeft: 25,
    marginRight: 25,
    width: '90%',
    justifyContent: 'center',
    height: 48,
    marginTop: 15,
  },

});
