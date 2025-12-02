import React, { useEffect, useState } from 'react'
import { View, FlatList, StyleSheet } from 'react-native'
import { Searchbar, ActivityIndicator } from 'react-native-paper'
import { useRouter } from 'expo-router'
import PokemonCard from '@/components/pokemon-card'

type PokemonItem = { name: string; url: string }

export default function Home() {
  const [data, setData] = useState<PokemonItem[]>([])
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const router = useRouter()

  useEffect(() => {
    fetch('https://pokeapi.co/api/v2/pokemon?limit=151')
      .then((r) => r.json())
      .then((json) => setData(json.results || []))
      .catch(() => setData([]))
      .finally(() => setLoading(false))
  }, [])

  const filtered = data.filter((p) => p.name.includes(query.toLowerCase()))

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator animating size="large" />
      </View>
    )
  }

  return (
    <View style={{ flex: 1 }}>
      <Searchbar placeholder="Buscar" value={query} onChangeText={setQuery} />
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.name}
        renderItem={({ item }) => {
          const parts = item.url.split('/').filter(Boolean)
          const id = parts[parts.length - 1]
          return (
            <PokemonCard
              name={item.name}
              id={id}
              onPress={() => router.push({ pathname: '/details', params: { url: item.url, name: item.name } })}
            />
          )
        }}
      />
    </View>
  )
}

const styles = StyleSheet.create({ center: { flex: 1, justifyContent: 'center', alignItems: 'center' } })
