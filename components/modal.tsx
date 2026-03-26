import React from "react";
import { Modal, View, Text, TouchableOpacity, StyleSheet } from "react-native";

type Props = {
  visible: boolean;
  message?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
  showCancel?: boolean;
  confirmText?: string;
};

export default function ConfirmModal({
  visible,
  message = "¿Confirmar?",
  onConfirm,
  onCancel,
  showCancel = true,
  confirmText = "Aceptar",
}: Props) {

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.box}>

          <Text style={styles.text}>{message}</Text>

          <View style={styles.buttons}>

            {showCancel && (
              <TouchableOpacity style={styles.cancel} onPress={onCancel}>
                <Text style={styles.btnText}>Cancelar</Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity style={styles.confirm} onPress={onConfirm}>
              <Text style={styles.btnText}>{confirmText}</Text>
            </TouchableOpacity>

          </View>

        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },

  box: {
    backgroundColor: "white",
    padding: 25,
    borderRadius: 15,
    width: "80%",
    alignItems: "center",
  },

  text: {
    fontSize: 18,
    marginBottom: 20,
    textAlign: "center",
  },

  buttons: {
    flexDirection: "row",
    gap: 20,
  },

  cancel: {
    backgroundColor: "#888",
    padding: 12,
    borderRadius: 10,
  },

  confirm: {
    backgroundColor: "#0864a2",
    padding: 12,
    borderRadius: 10,
  },

  btnText: {
    color: "white",
    fontWeight: "bold",
  },
});