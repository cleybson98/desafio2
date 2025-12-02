import React from 'react'
import { Image, StyleSheet } from 'react-native'
import { Card, Title } from 'react-native-paper'

type Props = { name: string; id: string; onPress?: () => void }

export default function PokemonCard({ name, id, onPress }: Props) {
  const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`
  return (
    <Card style={styles.card} onPress={onPress}>
      <Card.Content style={styles.content}>
        <Image source={{ uri: imageUrl }} style={styles.image} />
        <Title style={styles.title}>{name}</Title>
      </Card.Content>
    </Card>
  )
}

const styles = StyleSheet.create({
  card: { marginVertical: 6, marginHorizontal: 12 },
  content: { flexDirection: 'row', alignItems: 'center' },
  image: { width: 72, height: 72, marginRight: 12 },
  title: { textTransform: 'capitalize' }
})
