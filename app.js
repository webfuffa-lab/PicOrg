import { useState, useEffect } from "react";
import { Text, View, TouchableOpacity, Image, TextInput, StyleSheet } from "react-native";
import * as MediaLibrary from "expo-media-library";

export default function App() {
  const [step, setStep] = useState("start");
  const [folderName, setFolderName] = useState("");
  const [photos, setPhotos] = useState([]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    (async () => {
      const { status } = await MediaLibrary.requestPermissionsAsync();
      if (status === "granted") {
        const media = await MediaLibrary.getAssetsAsync({
          mediaType: "photo",
          first: 50,
        });
        setPhotos(media.assets);
      }
    })();
  }, []);

  const next = () => {
    if (index < photos.length - 1) setIndex(index + 1);
  };

  if (step === "start") {
    return (
      <View style={styles.center}>
        <Text style={styles.title}>PicOrg</Text>
        <Text>Vuoi creare una nuova cartella?</Text>
        <View style={styles.row}>
          <TouchableOpacity onPress={() => setStep("create")} style={styles.btn}>
            <Text>Sì</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setStep("gallery")} style={styles.btn}>
            <Text>No</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  if (step === "create") {
    return (
      <View style={styles.center}>
        <Text>Nome cartella</Text>
        <TextInput
          style={styles.input}
          placeholder="Vacanze Ibiza"
          value={folderName}
          onChangeText={setFolderName}
        />
        <TouchableOpacity onPress={() => setStep("gallery")} style={styles.btn}>
          <Text>Continua</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (!photos.length) {
    return (
      <View style={styles.center}>
        <Text>Caricamento foto...</Text>
      </View>
    );
  }

  const photo = photos[index];

  return (
    <View style={styles.container}>
      <Image source={{ uri: photo.uri }} style={styles.image} />

      <View style={styles.row}>
        <TouchableOpacity style={styles.btn} onPress={next}>
          <Text>Skip</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.btn, { backgroundColor: "green" }]} onPress={next}>
          <Text style={{ color: "white" }}>Save</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.btn, { backgroundColor: "red" }]} onPress={next}>
          <Text style={{ color: "white" }}>Delete</Text>
        </TouchableOpacity>
      </View>

      <Text style={{ color: "white" }}>
        {index + 1} / {photos.length}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: "100%",
    height: "70%",
    resizeMode: "contain",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  row: {
    flexDirection: "row",
    gap: 10,
    marginTop: 20,
  },
  btn: {
    padding: 10,
    backgroundColor: "#ddd",
    borderRadius: 8,
  },
  input: {
    borderWidth: 1,
    width: 200,
    padding: 8,
    marginTop: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
});
