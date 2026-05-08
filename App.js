import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  Alert,
  Image,
} from 'react-native'

export default function App() {
  const [personagem, setpersonagem] = useState('');
  const [nome, setNome] = useState('');
  const [especie, setEspecie] = useState('');
  const [status, setStatus] = useState('');
  const [imagem, setImagem] = useState('');
  const [loading, setLoading] = useState(false);

  async function buscarPersonagem() {
    if (nome.length === 0) {
      Alert.alert('Nome Inválido', 'Digite pelo menos uma letra para buscar o personagem.');
      return;
    }

    setEspecie('');
    setImagem('');
    setStatus('');
    setpersonagem(null);
    setLoading(true);

    try {
      const resposta = await fetch(`https://rickandmortyapi.com/api/character/?name=${nome}`);
      const dados = await resposta.json();

      if (dados.error) {
        Alert.alert("Personagem não encontrado");
        return;
      }

      const personagemEncontrado = dados.results[0];
      setpersonagem(personagemEncontrado);
      setEspecie(personagemEncontrado.species);
      setStatus(personagemEncontrado.status);
      setImagem(personagemEncontrado.image);
    } catch (erro) {
      Alert.alert("Erro", 'Não foi possível conectar. Verifique sua internet');
    } finally {
      setLoading(false);
    }
  }
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}> 🧪 Buscar personagem</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite o nome do personagem"
        value={nome}
        onChangeText={setNome}
        keyboardType="text"
        maxLength={15}
      />
      <TouchableOpacity style={styles.botao} onPress={buscarPersonagem}>
        <Text style={styles.botaoTexto}>Buscar</Text>
      </TouchableOpacity>

      {loading && <ActivityIndicator size="large" color="#1565C0" style={{ marginTop: 24 }} />}
      {personagem && (
        <View style={styles.resultado}>
          <Text style={styles.item}>Nome: {personagem.name}</Text>
          <Text style={styles.item}>Espécie: {personagem.species}</Text>
          <Text style={styles.item}>Status: {personagem.status}</Text>
          <Image source={{ uri: personagem.image }} style={styles.imagem} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    paddingTop: 80,
    backgroundColor: "#202329",
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 32,
    color: '#97CE4C'
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 18,
    backgroundColor: '#fff',
    marginBottom: 12,
  },
  botao: {
    backgroundColor: '#97CE4C',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  botaoTexto: {
    color: '#44281D',
    fontSize: 16,
    fontWeight: 'bold',
  },
  resultado: {
    marginTop: 32,
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    color: '#ffffff',
  },
  imagem: {
    width: 200,
    height: 200,
    marginTop: 16,
    borderRadius: 8,
  },
});


