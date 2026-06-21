# Source Sanitizer

A Visual Studio Code extension that helps developers detect, inspect, and remove unwanted characters from source code files.

Source Sanitizer is designed to keep codebases clean by identifying emojis and other problematic Unicode characters that may affect readability, consistency, or development workflows.

## Features

- Detect unwanted characters in source code
- Scan the active editor file
- Review detected characters before removal
- Remove selected characters
- Remove all detected characters in a single action
- Generate character reports
- Context menu integration
- Keyboard shortcut support

## Installation

### From VS Code Marketplace

1. Open Visual Studio Code
2. Go to Extensions
3. Search for "Source Sanitizer"
4. Click Install

### From Source

```bash
git clone https://github.com/Dev-Asfix/source-sanitizer.git
cd source-sanitizer
npm install
npm run compile
```

## Usage

### Scan a File

1. Open a source file
2. Press `Ctrl + Shift + U`
3. Review the detected characters

### Remove Characters

1. Run:

```text
Source Sanitizer: Remove Unwanted Characters
```

2. Confirm the action

### Generate a Report

Run:

```text
Source Sanitizer: Generate Character Report
```

A notification will display the total number of detected characters.

## Commands

| Command                                      | Description                |
| -------------------------------------------- | -------------------------- |
| Source Sanitizer: Scan Source                | Scan the current file      |
| Source Sanitizer: Remove Unwanted Characters | Remove detected characters |
| Source Sanitizer: Generate Character Report  | Generate a summary report  |

## Keyboard Shortcuts

| Shortcut         | Action            |
| ---------------- | ----------------- |
| Ctrl + Shift + U | Scan current file |

## Requirements

- Visual Studio Code 1.125.0 or later

## Development

```bash
npm install
npm run compile
```

Press `F5` to launch a new Extension Development Host.

## Roadmap

Future improvements may include:

- Workspace-wide scanning
- Advanced Unicode detection
- Invisible character detection
- Custom sanitization rules
- Exportable reports

## Contributing

Contributions, bug reports, and feature requests are welcome.

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Open a pull request

## License

MIT License
