import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import {
    Image,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View,
} from "react-native";

import { Book, books } from "../components/Books";
import colors from "../config/colors";
import AppText from "../components/AppText";



export default function BookDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const book = books.find((b) => b.id === id) as Book;

  if (!book) {
    return (
      <View style={styles.container}>
        <AppText style={styles.bookNotFound}>Book not found</AppText>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <AppText style={styles.backText}> Quay lại</AppText>
        </TouchableOpacity>
      </View>
      <View style={styles.content}>
        <Image source={book.image} style={styles.bookImage} />
        <AppText  style={styles.bookTitle}>
          {book.title}
        </AppText>
        <AppText  style={styles.bookAuthor}>
          Tác giả: {book.author}
        </AppText>
        <AppText style={styles.bookDescription}>
          {book.description}
        </AppText>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.light,
  },
  header: {
    padding: 20,
    backgroundColor: colors.white,
  },
  backButton: {
    alignSelf: "flex-start",
  },
  backText: {
    fontSize: 16,
    color: colors.danger,
  },
  content: {
    padding: 20,
    alignItems: "center",
  },
  bookImage: {
    width: 200,
    height: 300,
    borderRadius: 10,
    marginBottom: 20,
  },
  bookTitle: {
    textAlign: "center",
    marginBottom: 10,
  },
  bookAuthor: {
    textAlign: "center",
    marginBottom: 20,
    color: colors.medium,
  },
  bookDescription: {
    fontSize: 16,
    lineHeight: 24,
    textAlign: "justify",
  },
  bookNotFound: {
    textAlign: "center",
    fontSize: 18,
    color: colors.danger,
  },
});
