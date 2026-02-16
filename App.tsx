import React, { useState } from 'react';
import { Text, View, StyleSheet, TouchableOpacity } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';

export default function App() {
  const [scannedData, setScannedData] = useState<string | null>(null);
  const [permission, requestPermission] = useCameraPermissions();

  if (!permission) return <View />;
  
  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <TouchableOpacity style={styles.button} onPress={requestPermission}>
          <Text style={styles.buttonText}>Anna lupa käyttää kameraa</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const handleBarcodeScanned = ({ data }: { data: string }) => {

    if (!scannedData) {
      setScannedData(data);
    }
  };

  return (
    <View style={styles.container}>
      <CameraView
        style={StyleSheet.absoluteFillObject}
        onBarcodeScanned={handleBarcodeScanned}
        barcodeScannerSettings={{
          barcodeTypes: ["ean13", "ean8"],
        }}
      />
      {scannedData && (
        <View style={styles.overlay}>
          <View style={styles.resultBox}>
            <Text style={styles.resultText}>Viivakoodi: {scannedData}</Text>
            
            <TouchableOpacity 
              style={styles.scanAgainButton} 
              onPress={() => setScannedData(null)}
            >
              <Text style={styles.scanAgainText}>Skannaa uudestaan</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
  },
  
  overlay: {
    position: 'absolute',
    bottom: 50,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  resultBox: {
    backgroundColor: 'rgba(0,0,0,0.8)', 
    padding: 20,
    borderRadius: 5,
    alignItems: 'center',
    width: '80%',
  },
  resultText: {
    color: 'white',
    fontSize: 18,
    marginBottom: 15,
  },
  scanAgainButton: {
    backgroundColor: '#2196F3', 
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 3,
  },
  scanAgainText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
  button: {
    backgroundColor: '#2196F3',
    padding: 15,
    borderRadius: 5,
    alignSelf: 'center'
  },
  buttonText: {
    color: 'white',
    fontSize: 16
  }
});