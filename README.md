# Hash Generator

A browser-based tool that generates cryptographic hashes from text. Built with Next.js and runs entirely in your browser.

🔗 **Live Demo:** [Hash Generator](https://toolsvana.com/tool/hash-generator)

## What it does

This tool creates SHA-1 and SHA-256 cryptographic hashes from any text input. Useful for file verification, password hashing, and data integrity checks.

## Key features

- Generate SHA-1 hashes
- Generate SHA-256 hashes
- Instant hash generation
- Copy hashes with one click
- Works offline
- No data sent to servers

## How to use

1. Enter your text
2. Click "Generate Hashes"
3. Copy the hash you need

## Technical details

Built with Next.js 16, TypeScript, and Tailwind CSS. Uses Web Crypto API (crypto.subtle.digest) for secure hash generation.

## Running locally

```bash
npm install
npm run dev
```

## Building

```bash
npm run build
```

Output directory: `out`
