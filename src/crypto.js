// src/crypto.js
import CryptoJS from "crypto-js";

/**
 * Derive a 256-bit key from the master password
 * @param {string} password - User's master password
 * @returns {string} - SHA256 hash string
 */
export function generateKey(password) {
  return CryptoJS.SHA256(password).toString();
}

/**
 * Encrypt a plain string with AES
 * @param {string} text - The string to encrypt
 * @param {string} key - Master key
 * @returns {string} - Ciphertext
 */
export function encryptData(text, key) {
  return CryptoJS.AES.encrypt(text, key).toString();
}

/**
 * Decrypt AES encrypted string
 * @param {string} ciphertext - Encrypted data
 * @param {string} key - Master key
 * @returns {string} - Decrypted string
 */
export function decryptData(ciphertext, key) {
  try {
    const bytes = CryptoJS.AES.decrypt(ciphertext, key);
    const decrypted = bytes.toString(CryptoJS.enc.Utf8);
    return decrypted || "";
  } catch (err) {
    console.error("Decryption failed:", err);
    return "";
  }
}
