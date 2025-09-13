# **App Name**: Pocket LLM

## Core Features:

- Local LLM Runtime: Emulate an Ollama-like runtime using llama.cpp or MLC LLM, running as a foreground service.
- Native Background Service: Maintain the LLM loaded in the background using a native service, ensuring quick access.
- Local API Server: Expose a local HTTP API (127.0.0.1) for the UI to communicate with the LLM runtime.
- Mini-Terminal Interface: Provide a mini-terminal in the app to send commands/inference prompts and view logs from the LLM runtime.
- Inference: Send prompts to the locally running LLM via the local API and display the generated responses in the UI.
- Model Management: Allow users to manage LLM models, including downloading (if desired) and selecting models for the runtime to load.
- Command Processing Tool: The terminal processes LLM commands and also uses a tool to decide whether or not to reload models or retrieve LLM statuses.

## Style Guidelines:

- Primary color: Deep purple (#6750A4) to evoke a sense of innovation and intelligence.
- Background color: Light lavender (#E9DFF7), a desaturated tint of the primary color, providing a calming backdrop.
- Accent color: Teal (#50A48B) to complement the purple, offering contrast and visual interest for interactive elements.
- Body and headline font: 'Inter', a sans-serif font, will be used. Note: currently only Google Fonts are supported.
- Minimalist icons representing various LLM functions and commands within the app.
- Clean and structured layout for the mini-terminal and UI elements, optimizing for readability and usability.
- Subtle transitions and animations for actions such as sending commands and receiving responses, providing a smooth user experience.