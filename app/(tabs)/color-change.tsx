import React, { useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function ColorChange() {
    // State để lưu màu hiện tại
    const [backgroundColor, setBackgroundColor] = useState('#FFFFFF');

    // Hàm tạo màu ngẫu nhiên
    const generateRandomColor = () => {
        const letters = '0123456789ABCDEF';
        let color = '#';
        for (let i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        return color;
    };

    // Hàm xử lý khi nhấn nút đổi màu
    const handleChangeColor = () => {
        setBackgroundColor(generateRandomColor());
    };

    return (
        <ThemedView style={styles.container}>
            {/* Khối hiển thị màu */}
            <View style={[styles.colorBox, { backgroundColor }]} />
            
            <ThemedText style={styles.colorCode}>
                Mã màu: {backgroundColor}
            </ThemedText>
            {/* Nút đổi màu */}
            <TouchableOpacity 
                style={styles.button}
                onPress={handleChangeColor}
            >
                <ThemedText style={styles.buttonText}>Đổi màu</ThemedText>
            </TouchableOpacity>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    colorBox: {
        width: '100%',
        height: 200,
        borderRadius: 10,
        marginBottom: 20,
        // Thêm shadow cho khối màu
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    button: {
        backgroundColor: '#007AFF',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 8,
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
    },
    colorCode: {
        fontSize: 16,
        marginBottom: 20,
        fontFamily: 'monospace',
    },
});