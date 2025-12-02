import React, { useEffect, useState } from 'react'
import { View, Image, ScrollView, StyleSheet } from 'react-native'
import { Title, Paragraph, Chip, ActivityIndicator } from 'react-native-paper'
import { useLocalSearchParams } from 'expo-router'

export default function Details() {
  const params = useLocalSearchParams() as { url?: string; name?: string }
  const url = params?.url
  const name = params?.name
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!url) return
    setLoading(true)
    fetch(url)
      .then((r) => r.json())
      .then((json) => setData(json))
      .catch(() => setData(null))
      .finally(() => setLoading(false))
  }, [url])

  if (loading || !data) {
    return (
      <View style={styles.center}>
        <ActivityIndicator animating size="large" />
      </View>
    )
  }

  const image = data.sprites?.other?.['official-artwork']?.front_default

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {image && <Image source={{ uri: image }} style={styles.image} />}
      <Title style={styles.title}>{name}</Title>
      <Paragraph>Height: {data.height}</Paragraph>
      <Paragraph>Weight: {data.weight}</Paragraph>

      <Title style={{ marginTop: 12 }}>Types</Title>
      <View style={styles.row}>
        {data.types.map((t: any) => (
          <Chip key={t.type.name} style={styles.chip}>{t.type.name}</Chip>
        ))}
      </View>

      <Title style={{ marginTop: 12 }}>Abilities</Title>
      <View style={styles.row}>
        {data.abilities.map((a: any) => (
          <Chip key={a.ability.name} style={styles.chip}>{a.ability.name}</Chip>
        ))}
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: { padding: 16, alignItems: 'center' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  image: { width: 220, height: 220 },
  title: { textTransform: 'capitalize', marginTop: 8 },
  row: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 8, justifyContent: 'center' },
  chip: { margin: 4, textTransform: 'capitalize' }
})
