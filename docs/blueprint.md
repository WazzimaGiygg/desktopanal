# **App Name**: Desktop Wiki Zero

## Core Features:

- Desktop Icons: Replace the web-based navigation with desktop-like icons for each function.
- Windowed Interface: Each icon opens its respective function in a separate, windowed interface element within the app.
- Google Login: Allows users to log in using their Google accounts, storing the credential using Firebase Authentication.
- Article Management: Enables creating, editing, and deleting articles, storing the content to Firebase.
- Article Searching: Provides basic search functionalities that filters articles on the users screen based on keywords.
- Advanced Article Searching: AI tool that facilitates searching for an article from an external data source based on complex user queries by generating database requests based on titles, descriptions and uids
- User Role Management: Implements user roles (admin, user, guest) to control access to certain features, saved on Firestore.

## Style Guidelines:

- Primary color: Dark slate blue (#3F51B5), conveying professionalism and trustworthiness suitable for an administrative tool.
- Background color: Light gray (#F5F5F5), providing a neutral and clean backdrop to highlight content and desktop icons.
- Accent color: Cyan (#00BCD4), used for interactive elements like buttons and active states to draw attention without being distracting.
- Font: 'Inter', a sans-serif font, will be used for both headlines and body text to maintain a modern, readable, and consistent look throughout the interface.
- Use flat, minimalist icons for desktop shortcuts, following Material Design principles for consistency and clarity.
- Design a desktop-like layout with icons on a home screen and windowed panels for each function. The main screen contains an image to give it the feel of a desktop computer.
- Subtle transitions and animations on window open/close and button presses for a smooth, responsive user experience. Add a parallax effect.