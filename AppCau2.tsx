import React from 'react';
import {Platform,ActivityIndicator,Button, StatusBar, StyleSheet, Text, FlatList,View} from 'react-native';
import { getAuth, signInAnonymously } from '@react-native-firebase/auth';
import { useState, useEffect } from 'react';
import { collection, getFirestore, onSnapshot } from '@react-native-firebase/firestore';
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

const TOP_INSET =
  Platform.OS === 'android' ? (StatusBar.currentHeight ?? 24) : 44;
const db = getFirestore();

export default function Cau2() {
    const [loading, setLoading] = useState(true);
    const [products, setProducts] = useState([]);
    const [id, setId] = useState('')
    const [name, setName] = useState('')
    const [category, setCategory] = useState('')
    const [price, setPrice] = useState('')
    const [stock, setStock] = useState('')
    const [image, setImage] = useState('')



    signInAnonymously(getAuth())
  .then(() => {
    console.log('User signed in anonymously');
  })
  .catch(error => {
    if (error.code === 'auth/operation-not-allowed') {
      console.log('Enable anonymous in your firebase console.');
    }
    console.error(error);
  });

useEffect(() => {
    const subscriber = onSnapshot(
      collection(db, 'products'),
      querySnapshot => {
        const nextProducts = [];
        querySnapshot.forEach(documentSnapshot => {
          nextProducts.push({
            ...documentSnapshot.data(),
            key: documentSnapshot.id,
          });
        });
        setProducts(nextProducts);
        setLoading(false);
      },
      error => {
        console.error('Users listener failed:', error.message);
        setLoading(false);
      },
    );
    // Unsubscribe from events when no longer in use
    return () => subscriber();
  }, []);
  if (loading) {
    return <ActivityIndicator />;
  }
  const Item = ({products}) => (
    <View>
        <Text>{name}</Text>
    </View>
);
  // The complete example below renders `users` in a FlatList
  return (

    <SafeAreaProvider>
    <SafeAreaView style={styles.container}>
      <Text>{products.length} Products Manager</Text>
      <FlatList
        data={products}
        renderItem={({ item }) => (
        <View style={{ height: 50, flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <Text>{item.name}</Text>
          <Text>{item.category}</Text>
          <Text>{item.price} | {item.stock}</Text>
        </View>
      )}
      />
    
    <Button
        onPress={onPressLearnMore}
        title="Edit"
        />
    <Button
        onPress={onPressLearnMore}
        title="Delete"
        />
    </SafeAreaView>
  </SafeAreaProvider>

  );
}
  

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingTop: TOP_INSET + 24,
    paddingHorizontal: 24,
    gap: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111111',
  },
  subtitle: {
    fontSize: 15,
    color: '#444444',
  },
});