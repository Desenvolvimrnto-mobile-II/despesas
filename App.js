// App.js
import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Keyboard, SafeAreaView, Alert } from 'react-native';

export default function App() {
  const [receitas, setReceitas] = useState('');
  const [despesas, setDespesas] = useState('');
  const [resultado, setResultado] = useState('');
  const [mensagem, setMensagem] = useState('');

  const calcularEconomia = () => {
    // Fecha o teclado para melhor visualização do resultado
    Keyboard.dismiss();

    const r = parseFloat(receitas.replace(',', '.'));
    const d = parseFloat(despesas.replace(',', '.'));

    // Validação de entradas
    if (isNaN(r) || isNaN(d) || r < 0 || d < 0) {
      Alert.alert('Erro', 'Por favor, insira valores numéricos válidos para receitas e despesas.');
      return;
    }

    if (r < d) {
      setResultado('Atenção!');
      setMensagem('Suas despesas foram maiores que suas receitas este mês. Vamos reorganizar as finanças!');
      return;
    }

    const economia = r - d;
    // Evita divisão por zero se a receita for 0
    const porcentagem = r > 0 ? (economia / r) * 100 : 0;

    setResultado(`Você economizou ${porcentagem.toFixed(2)}%`);

    if (porcentagem > 15) {
      setMensagem('Ótimo! Invista seu dinheiro!');
    } else if (porcentagem >= 10 && porcentagem <= 15) {
      setMensagem('Bom trabalho! Vamos investir no próximo mês.');
    } else {
      setMensagem('Continue tentando! Cada passo é importante.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Controle de Despesas</Text>
        
        <TextInput
          style={styles.input}
          placeholder="Total de Receitas (R$)"
          keyboardType="numeric"
          value={receitas}
          onChangeText={setReceitas}
        />
        
        <TextInput
          style={styles.input}
          placeholder="Total de Despesas (R$)"
          keyboardType="numeric"
          value={despesas}
          onChangeText={setDespesas}
        />

        <TouchableOpacity style={styles.button} onPress={calcularEconomia}>
          <Text style={styles.buttonText}>Calcular Economia</Text>
        </TouchableOpacity>

        {resultado ? (
          <View style={styles.resultadoContainer}>
            <Text style={styles.resultadoTexto}>{resultado}</Text>
            <Text style={styles.mensagemTexto}>{mensagem}</Text>
          </View>
        ) : null}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f7',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1e3a5f',
    textAlign: 'center',
    marginBottom: 30,
  },
  input: {
    width: '100%',
    height: 50,
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 16,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  button: {
    width: '100%',
    height: 50,
    backgroundColor: '#28a745',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  resultadoContainer: {
    marginTop: 30,
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 8,
  },
  resultadoTexto: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1e3a5f',
  },
  mensagemTexto: {
    marginTop: 10,
    fontSize: 18,
    textAlign: 'center',
    color: '#333',
  },
});
