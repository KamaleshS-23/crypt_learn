// SDES (Simplified Data Encryption Standard) Implementation
// Educational cipher: 8-bit plaintext, 10-bit key, 2 rounds

const SDES = {
    // Permutation tables for SDES
    
    // PC1 - Key permutation (10 bits -> 10 bits, then split)
    PC1: [3, 5, 2, 7, 4, 10, 1, 9, 8, 6],
    
    // PC2 - Key permutation for round keys (10 bits -> 8 bits)
    PC2: [6, 3, 7, 4, 8, 5, 10, 9],
    
    // Initial Permutation
    IP: [2, 6, 3, 1, 4, 8, 5, 7],
    
    // Inverse of Initial Permutation
    IP_inv: [4, 1, 3, 5, 7, 2, 8, 6],
    
    // Expansion permutation (4 bits -> 8 bits)
    EP: [4, 1, 2, 3, 2, 3, 4, 1],
    
    // S-box 1 (4 bits -> 2 bits)
    S1: [
        [1, 0, 3, 2],
        [3, 2, 1, 0],
        [0, 2, 1, 3],
        [3, 1, 3, 2]
    ],
    
    // S-box 2 (4 bits -> 2 bits)
    S2: [
        [0, 1, 2, 3],
        [2, 0, 1, 3],
        [3, 0, 1, 0],
        [2, 1, 0, 3]
    ],
    
    // P4 - Permutation (4 bits -> 4 bits)
    P4: [2, 4, 3, 1],
    
    // Convert binary string to decimal
    binaryToDecimal(binary) {
        return parseInt(binary, 2);
    },
    
    // Convert decimal to binary string with padding
    decimalToBinary(decimal, bits) {
        return decimal.toString(2).padStart(bits, '0');
    },
    
    // Apply permutation
    permute(input, permutationTable) {
        let output = '';
        for (let i = 0; i < permutationTable.length; i++) {
            output += input[permutationTable[i] - 1];
        }
        return output;
    },
    
    // Left shift (rotate left)
    leftShift(input, times) {
        let output = input;
        for (let i = 0; i < times; i++) {
            output = output.substring(1) + output[0];
        }
        return output;
    },
    
    // XOR two binary strings
    xor(a, b) {
        return a.split('').map((bit, i) => String(parseInt(bit) ^ parseInt(b[i]))).join('');
    },
    
    // Generate round keys from master key
    generateRoundKeys(key) {
        // Ensure key is 10 bits
        if (key.length !== 10) {
            throw new Error('SDES key must be exactly 10 bits');
        }
        
        const steps = [];
        
        // Step 1: PC1 Permutation
        let perm1 = this.permute(key, this.PC1);
        steps.push({
            step: 1,
            title: 'Key PC1 Permutation',
            description: 'Apply PC1 permutation to 10-bit key to get 10 bits',
            input: key,
            output: perm1
        });
        
        // Split into two halves (5 bits each)
        let left = perm1.substring(0, 5);
        let right = perm1.substring(5, 10);
        
        const roundKeys = [];
        
        // Generate RoundKey1
        left = this.leftShift(left, 1);
        right = this.leftShift(right, 1);
        let rk1_input = left + right;
        let rk1 = this.permute(rk1_input, this.PC2);
        roundKeys.push(rk1);
        
        steps.push({
            step: 2,
            title: 'Round Key 1',
            description: 'Generate first 8-bit round key from 5-bit halves after left shift by 1',
            left: left,
            right: right,
            output: rk1
        });
        
        // Generate RoundKey2
        left = this.leftShift(left, 2);
        right = this.leftShift(right, 2);
        let rk2_input = left + right;
        let rk2 = this.permute(rk2_input, this.PC2);
        roundKeys.push(rk2);
        
        steps.push({
            step: 3,
            title: 'Round Key 2',
            description: 'Generate second 8-bit round key from 5-bit halves after left shift by 2',
            left: left,
            right: right,
            output: rk2
        });
        
        return { roundKeys, steps, success: true };
    },
    
    // Feistel Function (4 bits -> 4 bits)
    feistelFunction(rightHalf, roundKey) {
        // Expansion
        let expanded = this.permute(rightHalf, this.EP);
        
        // XOR with round key
        let xored = this.xor(expanded, roundKey);
        
        // Split and apply S-boxes
        let left4 = xored.substring(0, 4);
        let right4 = xored.substring(4, 8);
        
        let row1 = this.binaryToDecimal(left4[0] + left4[3]);
        let col1 = this.binaryToDecimal(left4[1] + left4[2]);
        let s1_out = this.S1[row1][col1];
        
        let row2 = this.binaryToDecimal(right4[0] + right4[3]);
        let col2 = this.binaryToDecimal(right4[1] + right4[2]);
        let s2_out = this.S2[row2][col2];
        
        // Combine S-box outputs (4 bits)
        let combined = this.decimalToBinary(s1_out, 2) + this.decimalToBinary(s2_out, 2);
        
        // P4 Permutation
        let result = this.permute(combined, this.P4);
        
        return result;
    },
    
    // Encrypt plaintext
    encryptWithSteps(plaintext, key) {
        try {
            // Validate inputs
            if (plaintext.length !== 8) {
                return { success: false, error: 'SDES plaintext must be exactly 8 bits' };
            }
            if (key.length !== 10) {
                return { success: false, error: 'SDES key must be exactly 10 bits' };
            }
            
            // Generate round keys
            const keyResult = this.generateRoundKeys(key);
            const roundKeys = keyResult.roundKeys;
            const steps = [];
            
            // Add key generation steps
            steps.push(...keyResult.steps);
            
            // Step: Initial Permutation
            let permuted = this.permute(plaintext, this.IP);
            steps.push({
                step: 4,
                title: 'Initial Permutation (IP)',
                description: 'Rearrange plaintext bits',
                input: plaintext,
                output: permuted,
                type: 'permutation'
            });
            
            let left = permuted.substring(0, 4);
            let right = permuted.substring(4, 8);
            
            // Round 1
            let feistel1 = this.feistelFunction(right, roundKeys[0]);
            let newLeft = this.xor(left, feistel1);
            
            steps.push({
                step: 5,
                title: 'Round 1 - Feistel Function',
                description: 'Apply Feistel function with round key 1',
                leftIn: left,
                rightIn: right,
                roundKey: roundKeys[0],
                feistelOutput: feistel1,
                leftOut: newLeft,
                rightOut: right,
                type: 'round'
            });
            
            left = right;
            right = newLeft;
            
            // Round 2
            let feistel2 = this.feistelFunction(right, roundKeys[1]);
            newLeft = this.xor(left, feistel2);
            
            steps.push({
                step: 6,
                title: 'Round 2 - Feistel Function',
                description: 'Apply Feistel function with round key 2',
                leftIn: left,
                rightIn: right,
                roundKey: roundKeys[1],
                feistelOutput: feistel2,
                leftOut: newLeft,
                rightOut: right,
                type: 'round'
            });
            
            // Swap (no swap needed as per SDES spec)
            left = newLeft;
            right = right;
            
            // Final Permutation
            let ciphertext = this.permute(right + left, this.IP_inv);
            
            steps.push({
                step: 7,
                title: 'Final Permutation (IP-1)',
                description: 'Apply inverse initial permutation',
                input: right + left,
                output: ciphertext,
                type: 'permutation'
            });
            
            return {
                success: true,
                plaintext: plaintext,
                ciphertext: ciphertext,
                key: key,
                steps: steps
            };
        } catch (error) {
            return { success: false, error: error.message };
        }
    },
    
    // Decrypt ciphertext
    decryptWithSteps(ciphertext, key) {
        try {
            if (ciphertext.length !== 8) {
                return { success: false, error: 'SDES ciphertext must be exactly 8 bits' };
            }
            if (key.length !== 10) {
                return { success: false, error: 'SDES key must be exactly 10 bits' };
            }
            
            // Generate round keys
            const keyResult = this.generateRoundKeys(key);
            const roundKeys = keyResult.roundKeys;
            
            // Inverse Initial Permutation
            let permuted = this.permute(ciphertext, this.IP);
            
            let left = permuted.substring(0, 4);
            let right = permuted.substring(4, 8);
            
            // Round 1 (with RK2 - reversed)
            let feistel1 = this.feistelFunction(right, roundKeys[1]);
            let newLeft = this.xor(left, feistel1);
            
            left = right;
            right = newLeft;
            
            // Round 2 (with RK1 - reversed)
            let feistel2 = this.feistelFunction(right, roundKeys[0]);
            newLeft = this.xor(left, feistel2);
            
            // Final Permutation
            let plaintext = this.permute(newLeft + right, this.IP_inv);
            
            return {
                success: true,
                ciphertext: ciphertext,
                plaintext: plaintext,
                key: key
            };
        } catch (error) {
            return { success: false, error: error.message };
        }
    },
    
    // Encrypt simple (no steps)
    encrypt(plaintext, key) {
        const result = this.encryptWithSteps(plaintext, key);
        if (result.success) {
            return { success: true, ciphertext: result.ciphertext };
        }
        return result;
    },
    
    // Decrypt simple (no steps)
    decrypt(ciphertext, key) {
        return this.decryptWithSteps(ciphertext, key);
    }
};
