import { useRouter } from "expo-router";
import { Image, ScrollView, StyleSheet, View } from "react-native";
import SearchBars from "../../../components/SearchBars";
import { icons } from "../../../constants/icons";
import { images } from "../../../constants/images";

export default function Index() {
  const router = useRouter();
  return (
    <View className="flex-1 bg-primary">
      <Image source={images.bg} className="absolute w-full z-0" />
      <ScrollView
        className="flex-1 px-5"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ minHeight: "100%", paddingBottom: 20 }}
      >
        <Image source={icons.logo} className="w-12 h-20 mt-20 mb-5 mx-auto" />
        <View className="flex-1 mt-5">
          <SearchBars
            onPress={() => router.push("/search")}
            placeholder="Search for a movie"
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
