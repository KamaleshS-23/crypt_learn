// AES (Advanced Encryption Standard) Implementation
// Educational implementation of AES-256 for learning purposes

const AES = {
    // AES constants
    BLOCK_SIZE: 16, // 128 bits
    KEY_SIZE: 32, // 256 bits
    ROUNDS: 14, // For AES-256
    
    // Rijndael S-box
    S_BOX: [
        0x63, 0x7c, 0x77, 0x7b, 0xf2, 0x6b, 0x6f, 0xc5, 0x30, 0x01, 0x67, 0x2b, 0xfe, 0xd7, 0xab, 0x76,
        0xca, 0x82, 0xc9, 0x7d, 0xfa, 0x59, 0x47, 0xf0, 0xad, 0xd4, 0xa2, 0xaf, 0x9c, 0xa4, 0x72, 0xc0,
        0xb7, 0xfd, 0x93, 0x26, 0x36, 0x3f, 0xf7, 0xcc, 0x34, 0xa5, 0xe5, 0xf1, 0x71, 0xd8, 0x31, 0x15,
        0x04, 0xc7, 0x23, 0xc3, 0x18, 0x96, 0x05, 0x9a, 0x07, 0x12, 0x80, 0xe2, 0xeb, 0x27, 0xb2, 0x75,
        0x09, 0x83, 0x2c, 0x1a, 0x1b, 0x6e, 0x5a, 0xa0, 0x52, 0x3b, 0xd6, 0xb3, 0x29, 0xe3, 0x2f, 0x84,
        0x53, 0xd1, 0x00, 0xed, 0x20, 0xfc, 0xb1, 0x5b, 0x6a, 0xcb, 0xbe, 0x39, 0x4a, 0x4c, 0x58, 0xcf,
        0xd0, 0xef, 0xaa, 0xfb, 0x43, 0x4d, 0x33, 0x85, 0x45, 0xf9, 0x02, 0x7f, 0x50, 0x3c, 0x9f, 0xa8,
        0x51, 0xa3, 0x40, 0x8f, 0x92, 0x9d, 0x38, 0xf5, 0xbc, 0xb6, 0xda, 0x21, 0x10, 0xff, 0xf3, 0xd2,
        0xcd, 0x0c, 0x13, 0xec, 0x5f, 0x97, 0x44, 0x17, 0xc4, 0xa7, 0x7e, 0x3d, 0x64, 0x5d, 0x19, 0x73,
        0x60, 0x81, 0x4f, 0xdc, 0x22, 0x2a, 0x90, 0x88, 0x46, 0xee, 0xb8, 0x14, 0xde, 0x5e, 0x0b, 0xdb,
        0xe0, 0x32, 0x3a, 0x0a, 0x49, 0x06, 0x24, 0x5c, 0xc2, 0xd3, 0xac, 0x62, 0x91, 0x95, 0xe4, 0x79,
        0xe7, 0xc8, 0x37, 0x6d, 0x8d, 0xd5, 0x4e, 0xa9, 0x6c, 0x56, 0xf4, 0xea, 0x65, 0x7a, 0xae, 0x08,
        0xba, 0x78, 0x25, 0x2e, 0x1c, 0xa6, 0xb4, 0xc6, 0xe8, 0xdd, 0x74, 0x1f, 0x4b, 0xbd, 0x8b, 0x8a,
        0x70, 0x3e, 0xb5, 0x66, 0x48, 0x03, 0xf6, 0x0e, 0x61, 0x35, 0x57, 0xb9, 0x86, 0xc1, 0x1d, 0x9e,
        0xe1, 0xf8, 0x98, 0x11, 0x69, 0xd9, 0x8e, 0x94, 0x9b, 0x1e, 0x87, 0xe9, 0xce, 0x55, 0x28, 0xdf,
        0x8c, 0xa1, 0x89, 0x0d, 0xbf, 0xe6, 0x42, 0x68, 0x41, 0x99, 0x2d, 0x0f, 0xb0, 0x54, 0xbb, 0x16
    ],
    
    // Rijndael Inverse S-box
    INV_S_BOX: [
        0x52, 0x09, 0x6a, 0xd5, 0x30, 0x36, 0xa5, 0x38, 0xbf, 0x40, 0xa3, 0x9e, 0x81, 0xf3, 0xd7, 0xfb,
        0x7c, 0xe3, 0x39, 0x82, 0x9b, 0x2f, 0xff, 0x87, 0x34, 0x8e, 0x43, 0x44, 0xc4, 0xde, 0xe9, 0xcb,
        0x54, 0x7b, 0x94, 0x32, 0xa6, 0xc2, 0x23, 0x3d, 0xee, 0x4c, 0x95, 0x0b, 0x42, 0xfa, 0xc3, 0x4e,
        0x08, 0x2e, 0xa1, 0x66, 0x28, 0xd9, 0x24, 0xb2, 0x76, 0x5b, 0xa2, 0x49, 0x6d, 0x8b, 0xd1, 0x25,
        0x72, 0xf8, 0xf6, 0x64, 0x86, 0x68, 0x98, 0x16, 0xd4, 0xa4, 0x5c, 0xcc, 0x5d, 0x65, 0xb6, 0x92,
        0x6c, 0x70, 0x48, 0x50, 0xfd, 0xed, 0xb9, 0xda, 0x5e, 0x15, 0x46, 0x57, 0xa7, 0x8d, 0x9d,
        0x84, 0x90, 0xd8, 0xab, 0x00, 0x8c, 0xbc, 0xd3, 0x0a, 0xf7, 0xe4, 0x58, 0x05, 0xb8, 0xb3,
        0x45, 0x06, 0xd0, 0x2c, 0x1e, 0x8f, 0xca, 0x3f, 0x0f, 0x02, 0xc1, 0xaf, 0xbd, 0x03, 0x01,
        0x13, 0x8a, 0x6b, 0x3a, 0x91, 0x11, 0x41, 0x4f, 0x67, 0xdc, 0xea, 0x97, 0xf2, 0xcf, 0xce,
        0xf0, 0xb4, 0xe6, 0x73, 0x96, 0xac, 0x74, 0x22, 0xe7, 0xad, 0x35, 0x85, 0xe2, 0xf9, 0x37, 0xe8, 0x1c,
        0x75, 0xdf, 0x6e, 0x47, 0xf1, 0x1a, 0x71, 0x1d, 0x29, 0xc5, 0x89, 0x6f, 0xb7, 0x62, 0x0e,
        0xaa, 0x18, 0xbe, 0x1b, 0xfc, 0x56, 0x3e, 0x4b, 0xc6, 0xd2, 0x79, 0x20, 0x9a, 0xdb, 0xc0, 0xfe,
        0x78, 0xcd, 0x5a, 0xf4, 0x1f, 0xdd, 0xa8, 0x33, 0x88, 0x07, 0xc7, 0x31, 0xb1, 0x12, 0x10,
        0x59, 0x27, 0x80, 0xec, 0x5f, 0x60, 0x51, 0x7f, 0xa9, 0x19, 0xb5, 0x4a, 0x0d, 0x2d, 0xe5,
        0x7a, 0x9f, 0x93, 0xc9, 0x9c, 0xef, 0xa0, 0xe0, 0x3b, 0x4d, 0xae, 0x2a, 0xf5, 0xb0, 0xc8, 0xeb, 0xbb,
        0x3c, 0x83, 0x53, 0x99, 0x61, 0x17, 0x2b, 0x04, 0x7e, 0xba, 0x77, 0xd6, 0x26, 0xe1, 0x69, 0x14,
        0x63, 0x55, 0x21, 0x0c, 0x7d
    ],
    
    // Round constants (Rcon)
    RCON: [
        0x00, 0x01, 0x02, 0x04, 0x08, 0x10, 0x20, 0x40, 0x80, 0x1b, 0x36, 0x6c, 0xd8, 0xab, 0x4d, 0x9a, 0x2f, 0x5e, 0xbc, 0x63, 0xc6, 0x97, 0x35, 0x6a, 0xd4, 0xb3, 0x7f, 0xe6, 0xd2, 0xab, 0x76, 0xca, 0x82, 0xc9, 0x7d, 0xfa, 0x59, 0x47, 0xf0, 0xad, 0xd4, 0xa2, 0xaf, 0x9c, 0xa4, 0x72, 0xc0,
        0xb7, 0xfd, 0x93, 0x26, 0x36, 0x3f, 0xf7, 0xcc, 0x34, 0xa5, 0xe5, 0xf1, 0x71, 0xd8, 0x31, 0x15, 0x04, 0xc7, 0x23, 0xc3, 0x18, 0x96, 0x05, 0x9a, 0x07, 0x12, 0x80, 0xe2, 0xeb, 0x27, 0xb2, 0x75, 0x09, 0x83, 0x2c, 0x1a, 0x1b, 0x6e, 0x5a, 0xa0, 0x52, 0x3b, 0xd6, 0xb3, 0x29, 0xe3, 0x2f, 0x84, 0x53, 0xd1, 0x00, 0xed, 0x20, 0xfc, 0xb1, 0x5b, 0x6a, 0xcb, 0xbe, 0x39, 0x4a, 0x4c, 0x58, 0xcf,
        0xd0, 0xef, 0xaa, 0xfb, 0x43, 0x4d, 0x33, 0x85, 0x45, 0xf9, 0x02, 0x7f, 0x50, 0x3c, 0x9f, 0xa8, 0x51, 0xa3, 0x40, 0x8f, 0x92, 0x9d, 0x38, 0xf5, 0xbc, 0xb6, 0xda, 0x21, 0x10, 0xff, 0xf3, 0xd2,
        0xcd, 0x0c, 0x13, 0xec, 0x5f, 0x97, 0x44, 0x17, 0xc4, 0xa7, 0x7e, 0x3d, 0x64, 0x5d, 0x19, 0x73, 0x60, 0x81, 0x4f, 0xdc, 0x22, 0x2a, 0x90, 0x88, 0x46, 0xee, 0xb8, 0x14, 0xde, 0x5e, 0x0b, 0xdb,
        0xe0, 0x32, 0x3a, 0x0a, 0x49, 0x06, 0x24, 0x5c, 0xc2, 0xd3, 0xac, 0x62, 0x91, 0x95, 0xe4, 0x79, 0xe7, 0xc8, 0x37, 0x6d, 0x8d, 0xd5, 0x4e, 0xa9, 0x6c, 0x56, 0xf4, 0xea, 0x65, 0x7a, 0xae, 0x08,
        0xba, 0x78, 0x25, 0x2e, 0x1c, 0xa6, 0xb4, 0xc6, 0xe8, 0xdd, 0x74, 0x1f, 0x4b, 0xbd, 0x8b, 0x8a, 0x70, 0x3e, 0xb5, 0x66, 0x48, 0x03, 0xf6, 0x0e, 0x61, 0x35, 0x57, 0xb9, 0x86, 0xc1, 0x1d, 0x9e,
        0xe1, 0xf8, 0x98, 0x11, 0x69, 0xd9, 0x8e, 0x94, 0x9b, 0x1e, 0x87, 0xe9, 0xce, 0x55, 0x28, 0xdf, 0x8c, 0xa1, 0x89, 0x0d, 0xbf, 0xe6, 0x42, 0x68, 0x41, 0x99, 0x2d, 0x0f, 0xb0, 0x54, 0xbb, 0x16
    ],
    
    // Helper function: XOR two arrays
    xor(a, b) {
        const result = new Array(a.length);
        for (let i = 0; i < a.length; i++) {
            result[i] = a[i] ^ b[i];
        }
        return result;
    },
    
    // Helper function: Multiply two numbers in GF(2^8)
    gmul(a, b) {
        let p = 0;
        let hi_bit_set;
        for (let i = 0; i < 8; i++) {
            if (b & 1) {
                p ^= a;
            }
            hi_bit_set = (a & 0x80);
            a <<= 1;
            if (hi_bit_set) {
                a ^= 0x1b;
            }
            b >>= 1;
        }
        return p;
    },
    
    // Helper function: Convert string to bytes
    stringToBytes(str) {
        const bytes = [];
        for (let i = 0; i < str.length; i++) {
            bytes.push(str.charCodeAt(i));
        }
        return bytes;
    },
    
    // Helper function: Convert bytes to hex string
    bytesToHex(bytes) {
        return bytes.map(byte => byte.toString(16).padStart(2, '0')).join('');
    },
    
    // Helper function: Convert hex string to bytes
    hexToBytes(hex) {
        const bytes = [];
        for (let i = 0; i < hex.length; i += 2) {
            bytes.push(parseInt(hex.substr(i, 2), 16));
        }
        return bytes;
    },
    
    // Helper function: Convert bytes to string
    bytesToString(bytes) {
        return bytes.map(byte => String.fromCharCode(byte)).join('');
    },
    
    // Key expansion for AES-256
    expandKey(key) {
        const keyWords = [];
        
        // Convert key to 4-byte words
        for (let i = 0; i < 8; i++) {
            keyWords[i] = [
                key[i * 4] || 0,
                key[i * 4 + 1] || 0,
                key[i * 4 + 2] || 0,
                key[i * 4 + 3] || 0
            ];
        }
        
        // Key expansion
        for (let i = 8; i < 60; i++) {
            let temp = keyWords[i - 1];
            
            if (i % 8 === 0) {
                temp = [
                    this.S_BOX[temp[0]] ^ this.S_BOX[temp[1] ^ this.RCON[Math.floor(i / 8) - 1]],
                    this.S_BOX[temp[2]],
                    this.S_BOX[temp[3]]
                ];
            } else {
                temp = [
                    temp[0] ^ this.S_BOX[temp[1] ^ temp[2]],
                    temp[1] ^ this.S_BOX[temp[2] ^ temp[3]],
                    temp[2] ^ this.S_BOX[temp[3] ^ temp[0]],
                    temp[3] ^ this.S_BOX[temp[0] ^ temp[1]]
                ];
            }
            
            keyWords[i] = this.xor(keyWords[i - 8], temp);
        }
        
        return keyWords;
    },
    
    // Add round key
    addRoundKey(state, roundKey) {
        const result = [];
        for (let i = 0; i < 4; i++) {
            result[i] = this.xor(state[i], roundKey[i]);
        }
        return result;
    },
    
    // Sub bytes
    subBytes(state) {
        const result = [];
        for (let i = 0; i < 4; i++) {
            result[i] = [
                this.S_BOX[state[i][0]],
                this.S_BOX[state[i][1]],
                this.S_BOX[state[i][2]],
                this.S_BOX[state[i][3]]
            ];
        }
        return result;
    },
    
    // Inverse sub bytes
    invSubBytes(state) {
        const result = [];
        for (let i = 0; i < 4; i++) {
            result[i] = [
                this.INV_S_BOX[state[i][0]],
                this.INV_S_BOX[state[i][1]],
                this.INV_S_BOX[state[i][2]],
                this.INV_S_BOX[state[i][3]]
            ];
        }
        return result;
    },
    
    // Shift rows
    shiftRows(state) {
        const result = [];
        result[0] = [state[0][0], state[0][1], state[0][2], state[0][3]];
        result[1] = [state[1][1], state[1][2], state[1][3], state[1][0]];
        result[2] = [state[2][2], state[2][3], state[2][0], state[2][1]];
        result[3] = [state[3][3], state[3][0], state[3][1], state[3][2]];
        return result;
    },
    
    // Inverse shift rows
    invShiftRows(state) {
        const result = [];
        result[0] = [state[0][0], state[0][3], state[0][2], state[0][1]];
        result[1] = [state[1][3], state[1][0], state[1][3], state[1][2]];
        result[2] = [state[2][2], state[2][1], state[2][0], state[2][3]];
        result[3] = [state[3][1], state[3][2], state[3][3], state[3][0]];
        return result;
    },
    
    // Mix columns
    mixColumns(state) {
        const result = [];
        for (let c = 0; c < 4; c++) {
            result[c] = [
                this.gmul(state[0][c], 2) ^ this.gmul(state[1][c], 3) ^ this.gmul(state[2][c], 1) ^ this.gmul(state[3][c], 1),
                this.gmul(state[0][c], 1) ^ this.gmul(state[1][c], 2) ^ this.gmul(state[2][c], 3) ^ this.gmul(state[3][c], 2),
                this.gmul(state[0][c], 1) ^ this.gmul(state[1][c], 1) ^ this.gmul(state[2][c], 2) ^ this.gmul(state[3][c], 3),
                this.gmul(state[0][c], 3) ^ this.gmul(state[1][c], 1) ^ this.gmul(state[2][c], 1) ^ this.gmul(state[3][c], 2)
            ];
        }
        return result;
    },
    
    // Inverse mix columns
    invMixColumns(state) {
        const result = [];
        for (let c = 0; c < 4; c++) {
            result[c] = [
                this.gmul(0x0e, state[0][c]) ^ this.gmul(0x0b, state[1][c]) ^ this.gmul(0x0d, state[2][c]) ^ this.gmul(0x09, state[3][c]),
                this.gmul(0x09, state[0][c]) ^ this.gmul(0x0d, state[1][c]) ^ this.gmul(0x0b, state[2][c]) ^ this.gmul(0x0e, state[3][c]),
                this.gmul(0x0d, state[0][c]) ^ this.gmul(0x09, state[1][c]) ^ this.gmul(0x0e, state[2][c]) ^ this.gmul(0x0b, state[3][c]),
                this.gmul(0x0b, state[0][c]) ^ this.gmul(0x0e, state[1][c]) ^ this.gmul(0x09, state[2][c]) ^ this.gmul(0x0d, state[3][c])
            ];
        }
        return result;
    },
    
    // Convert 1D array to 2D state matrix
    toStateMatrix(bytes) {
        const state = [];
        for (let i = 0; i < 4; i++) {
            state[i] = [
                bytes[i * 4] || 0,
                bytes[i * 4 + 1] || 0,
                bytes[i * 4 + 2] || 0,
                bytes[i * 4 + 3] || 0
            ];
        }
        return state;
    },
    
    // Convert 2D state matrix to 1D array
    fromStateMatrix(state) {
        const bytes = [];
        for (let i = 0; i < 4; i++) {
            for (let j = 0; j < 4; j++) {
                bytes[i * 4 + j] = state[i][j];
            }
        }
        return bytes;
    },
    
    // AES encryption round
    encryptRound(state, roundKey) {
        let result = this.addRoundKey(state, roundKey);
        result = this.subBytes(result);
        result = this.shiftRows(result);
        result = this.mixColumns(result);
        return result;
    },
    
    // AES decryption round
    decryptRound(state, roundKey) {
        let result = this.addRoundKey(state, roundKey);
        result = this.invShiftRows(result);
        result = this.invSubBytes(result);
        result = this.invMixColumns(result);
        return result;
    },
    
    // Main encryption function
    encrypt(plaintext, key) {
        try {
            // Convert inputs
            const plaintextBytes = typeof plaintext === 'string' ? this.stringToBytes(plaintext) : plaintext;
            const keyBytes = typeof key === 'string' ? this.stringToBytes(key) : key;
            
            // Pad plaintext to 16 bytes (AES-128 block size)
            const paddedPlaintext = this.padData(plaintextBytes, 16);
            
            // Expand key
            const expandedKey = this.expandKey(keyBytes);
            
            const ciphertext = [];
            
            // Process each 16-byte block
            for (let block = 0; block < paddedPlaintext.length / 16; block++) {
                const blockOffset = block * 16;
                const blockBytes = paddedPlaintext.slice(blockOffset, blockOffset + 16);
                
                // Convert to state matrix
                let state = this.toStateMatrix(blockBytes);
                
                // Initial round key addition
                state = this.addRoundKey(state, expandedKey[0]);
                
                // 9 rounds for AES-128
                for (let round = 1; round < 10; round++) {
                    state = this.encryptRound(state, expandedKey[round]);
                }
                
                // Final round (no MixColumns)
                state = this.addRoundKey(state, expandedKey[10]);
                state = this.subBytes(state);
                state = this.shiftRows(state);
                state = this.addRoundKey(state, expandedKey[11]);
                
                // Convert back to bytes
                const blockCiphertext = this.fromStateMatrix(state);
                
                // Add to result
                for (let i = 0; i < 16; i++) {
                    ciphertext[blockOffset + i] = blockCiphertext[i];
                }
            }
            
            return {
                success: true,
                ciphertext: this.bytesToHex(ciphertext),
                bytes: ciphertext
            };
        } catch (error) {
            return {
                success: false,
                error: error.message
            };
        }
    },
    
    // Main decryption function
    decrypt(ciphertext, key) {
        try {
            // Convert inputs
            const ciphertextBytes = typeof ciphertext === 'string' ? this.hexToBytes(ciphertext) : ciphertext;
            const keyBytes = typeof key === 'string' ? this.stringToBytes(key) : key;
            
            // Expand key
            const expandedKey = this.expandKey(keyBytes);
            
            const plaintext = [];
            
            // Process each 16-byte block
            for (let block = 0; block < ciphertextBytes.length / 16; block++) {
                const blockOffset = block * 16;
                const blockBytes = ciphertextBytes.slice(blockOffset, blockOffset + 16);
                
                // Convert to state matrix
                let state = this.toStateMatrix(blockBytes);
                
                // Initial round key addition
                state = this.addRoundKey(state, expandedKey[11]);
                
                // 9 rounds for AES-128
                for (let round = 10; round > 1; round--) {
                    state = this.decryptRound(state, expandedKey[round]);
                }
                
                // Final round key addition
                state = this.addRoundKey(state, expandedKey[0]);
                
                // Convert back to bytes
                const blockPlaintext = this.fromStateMatrix(state);
                
                // Add to result
                for (let i = 0; i < 16; i++) {
                    plaintext[blockOffset + i] = blockPlaintext[i];
                }
            }
            
            // Remove padding
            const unpaddedPlaintext = this.unpadData(plaintext);
            
            return {
                success: true,
                plaintext: this.bytesToString(unpaddedPlaintext),
                bytes: unpaddedPlaintext
            };
        } catch (error) {
            return {
                success: false,
                error: error.message
            };
        }
    },
    
    // PKCS#7 padding
    padData(data, blockSize) {
        const padding = blockSize - (data.length % blockSize);
        const padded = [...data];
        
        if (padding === 0) {
            return padded;
        }
        
        // Add padding bytes
        for (let i = 0; i < padding; i++) {
            padded.push(padding);
        }
        
        return padded;
    },
    
    // Remove PKCS#7 padding
    unpadData(data) {
        if (data.length === 0) return data;
        
        const paddingLength = data[data.length - 1];
        if (paddingLength > 0 && paddingLength <= 16) {
            return data.slice(0, -paddingLength);
        }
        
        return data;
    },
    
    // Generate random key
    generateKey(size = 256) {
        const key = [];
        for (let i = 0; i < size / 8; i++) {
            key.push(Math.floor(Math.random() * 256));
        }
        return this.bytesToHex(key);
    },
    
    // Validate key format
    validateKey(key) {
        if (typeof key === 'string') {
            // Check if it's valid hex
            if (!/^[0-9a-fA-F]*$/.test(key)) {
                return { valid: false, error: 'Key must be in hexadecimal format' };
            }
            
            // Check length (128, 192, or 256 bits)
            const validLengths = [32, 48, 64];
            if (!validLengths.includes(key.length)) {
                return { valid: false, error: 'Key must be 128, 192, or 256 bits (32, 48, or 64 hex characters)' };
            }
        } else if (Array.isArray(key)) {
            // Check byte array length
            const validLengths = [16, 24, 32];
            if (!validLengths.includes(key.length)) {
                return { valid: false, error: 'Key must be 16, 24, or 32 bytes' };
            }
        }
        
        return { valid: true };
    }
};
