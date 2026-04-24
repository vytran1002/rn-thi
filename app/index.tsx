import { Link } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  Image,
  RefreshControl,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { Book, books as initialBooks } from "./components/Books";
import colors from "./config/colors";
import Swipeable from "react-native-gesture-handler/ReanimatedSwipeable";
import AppText from "./components/AppText";

export default function LibraryScreen() {
  const [books, setBooks] = useState<Book[]>(initialBooks);
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = () => {
    setRefreshing(true);
    // Simulate refresh
    setTimeout(() => {
      setBooks(initialBooks);
      setRefreshing(false);
    }, 1000);
  };

  const deleteBook = (id: string) => {
    setBooks(books.filter((book) => book.id !== id));
  };

  const renderItem = ({ item }: { item: Book }) => {
    const renderRightActions = () => (
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => deleteBook(item.id)}
      >
        <AppText style={styles.deleteText}>Xóa</AppText>
      </TouchableOpacity>
    );

    return (
      <Swipeable renderRightActions={renderRightActions}>
        <TouchableOpacity style={styles.bookItem}>
          <Link href={`/book/${item.id}`} style={styles.link}>
            <View style={styles.bookContent}>
              <Image source={item.image} style={styles.bookImage} />
              <AppText style={styles.text}>nổi bật</AppText>
              <View style={styles.bookInfo}>
                <AppText style={styles.bookTitle}>{item.title}</AppText>
                <AppText style={styles.bookAuthor}>{item.author}</AppText>
              </View>
            </View>
          </Link>
        </TouchableOpacity>
      </Swipeable>
    );
  };

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <AppText style={styles.emptyText}>
        Danh sách Trống hãy kéo xuống từ phía trên để khôi phục lại toàn bộ dữ
        liệu ban đầu
      </AppText>
    </View>
  );

  return (
    <FlatList
      data={books}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      ListEmptyComponent={renderEmpty}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
      ListHeaderComponent={
        <View style={styles.header}>
          <AppText style={styles.headerTitle}>Thư viện sách</AppText>
        </View>
      }
      stickyHeaderIndices={[0]}
      contentContainerStyle={{ backgroundColor: colors.light }}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.light,
  },
  header: {
    backgroundColor: colors.white,
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.medium,
  },
  headerTitle: {
    textAlign: "center",
  },
  stickyHeader: {
    height: 0, // Invisible but takes space for sticky
  },
  bookItem: {
    backgroundColor: colors.white,
    margin: 10,
    borderRadius: 10,
    elevation: 3,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  link: {
    flex: 1,
  },
  bookContent: {
    flexDirection: "row",
    padding: 15,
  },
  bookImage: {
    width: 80,
    height: 120,
    borderRadius: 5,
  },
  bookInfo: {
    flex: 1,
    marginLeft: 15,
    justifyContent: "center",
  },
  bookTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
  },
  bookAuthor: {
    fontSize: 14,
    color: colors.medium,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  emptyText: {
    textAlign: "center",
    fontSize: 16,
    color: colors.medium,
  },
  deleteButton: {
    backgroundColor: colors.danger,
    justifyContent: "center",
    alignItems: "center",
    width: 80,
    height: "100%",
  },
  deleteText: {
    color: colors.white,
    fontWeight: "bold",
  },
  text: {
    fontSize: 10,
    borderWidth: 1,
    borderColor: "black",
    borderRadius: 50,
    position: "absolute",
    marginTop: 10,
    padding: 3,
    marginLeft: 100,  
    backgroundColor: colors.primary,
  },
});
