  import {
    StyleSheet,
    Text,
    View,
    TextInput,
    ScrollView,
    TouchableOpacity,
  } from 'react-native';
  import { useState } from 'react';
  import { Card } from 'react-native-paper';

  export default function App() {
    const [item, setItem] = useState();
    const [items, setItems] = useState([]);

    const handleItem = () => {
      if (!item || item.trim() === '') {
        return;
      }
      setItems([...items, item]);
      setItem('');
    };

    return (
      <ScrollView style={styles.container}>
      <View>
        <Text style={styles.paragraph}>My Favorite Movies and TV Shows</Text>
        <View style={styles.wrapper}>
          <TextInput
            style={styles.input}
            placeholder="Enter Item"
            value={item}
            onChangeText={(text) => setItem(text)}></TextInput>
          <TouchableOpacity onPress={() => handleItem()}>
            <View style={styles.addWrapper}>
              <Text style={styles.addText}>+</Text>
            </View>
          </TouchableOpacity>
          </View>
          <Card style={styles.card}>
            <View> 
              {items.map((item, index) => {
                return <Title key={index} text={item} />;
              })}
            </View> 
          </Card>
        </View>
          </ScrollView>
    );
  }

  const Title = (name) => {
    return (
      <View style={styles.item}>
          <View style={styles.itemLeft}>
            <Text style={{ color: 'white'}}>● {name.text}</Text>
          </View>
      </View>
    );
  };

  const styles = StyleSheet.create({
    item: {
      padding: 10,
    },
    card: {
      width: '80%',
      alignSelf: 'center',
      backgroundColor: '#020202',
      margin: 15,
      borderRadius: 10,
      shadowColor: '#800',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.8,
      shadowRadius: 10,
    },
    input: {
      borderRadius: 10,
      padding: 10,
      margin: 10,
      width: '60%',
      height: 40,
      maxWidth: 600,
      backgroundColor: '#EEEEEE',
      textAlign: 'center',
    },
    wrapper: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
    },
    addWrapper: {
      width: 40,
      height: 40,
      backgroundColor: '#EEEEEE',
      borderRadius: 50,
      justifyContent: 'center',
      alignItems: 'center',
    },
    itemLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      marginLeft: 10,
    },
    container: {
      flex: 1,
      paddingTop: 100,
      backgroundColor: '#060606',
      padding: 8,
    },
    paragraph: {
      margin: 24,
      marginBottom: 10,
      fontSize: 25,
      fontWeight: 'bold',
      textAlign: 'center',
      color: '#800',
    },
  });
