import axios from 'axios';
import { ImageBackground } from 'expo-image';
import { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";



export default function RandomDog() {
  const [image, setImage] = useState(null);
  const [error, setError] = useState(null);

  const fetchRandomDog = async () => {
    try {
      
      const response = await axios.get("https://dog.ceo/api/breeds/image/random");
      setImage(response.data.message);
      setError(null);
    } catch (err) {
  };
}
  useEffect(() => {
    fetchRandomDog();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cachorro Aleatório 🐕</Text>
      
      {error && <Text style={styles.error}>{error}</Text>}
        <ImageBackground
          source={image} 
          style={styles.image}
        />
      
      <TouchableOpacity 
        style={styles.button} 
        onPress={fetchRandomDog}
      >
        <Text style={styles.buttonText}>
          {"Carregando..."}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  image: {
    width: 300,
    height: 300,
    borderRadius: 10,
    marginVertical: 20,
  },
  button: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 10,
    marginTop: 10,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  error: {
    color: "red",
    marginBottom: 10,
  },
  loading: {
    fontSize: 16,
    color: "#666",
  },
});