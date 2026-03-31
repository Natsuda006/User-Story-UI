# Design Document: Thai Grammar Checker Web Client

## Overview

Thai Grammar Checker Web Client เป็น single-page application (SPA) ที่ให้บริการตรวจสอบและแก้ไขไวยากรณ์ภาษาไทยแบบ real-time ผ่าน web browser โดยใช้ React เป็น UI framework และเชื่อมต่อกับ backend API ที่มีอยู่แล้ว

ระบบออกแบบให้รองรับผู้ใช้ 3 ระดับ (Guest, Registered User, Pro User) โดยแต่ละระดับจะมีสิทธิ์การใช้งานที่แตกต่างกัน ใช้ token-based authentication สำหรับการจัดการ session และ feature access control

## Architecture

### High-Level Architecture

```mermaid
graph TB
    subgraph "Browser"
        UI[React UI Components]
        State[State Management]
        API[API Client Layer]
    end
    
    subgraph "Backend API (Existing)"
        Auth[Auth Endpoints]
        AI[AI Endpoints]
        Docs[Document Endpoints]
    end
    
    UI --> State
    State --> API
    API --> Auth
    API --> AI
    API --> Docs
```

### Component Architecture

```mermaid
graph TB
    App[App Component]
    
    App --> Router[Router]
    App --> AuthContext[Auth Context Provider]
    
    Router --> EditorPage[Editor Page]
    Router --> LoginPage[Login Page]
    Router --> RegisterPage[Register Page]
    Router --> DocsPage[Documents Page]
    
    EditorPage --> Editor[Text Editor]
    EditorPage --> ErrorPanel[Error Summary Panel]
    EditorPage --> TokenDisplay[Token Display]
    EditorPage --> Toolbar[Toolbar]
    
    Editor --> ErrorHighlight[Error Highlighting]
    Editor --> SuggestionPopup[Suggestion Popup]
    
    Toolbar --> AutoCorrect[Auto-Correct Button]
    Toolbar --> ToneAdjust[Tone Adjust Buttons]
    Toolbar --> SaveDoc[Save Document Button]
```

### State Management Strategy

ใช้ React Context API สำหรับ global state:
- **AuthContext**: User authentication state, token, user tier
- **EditorContext**: Editor content, errors, suggestions, loading states
- **DocumentContext**: Document list, current document

Local component state สำหรับ UI-specific state (popup visibility, form inputs)

## Components and Interfaces

### 1. API Client Layer

**Purpose**: Centralized API communication with error handling and authentication

**Interface**:
```typescript
interface ApiClient {
  // Grammar checking
  checkGrammar(text: string): Promise<GrammarCheckResponse>
  autoCorrect(text: string): Promise<AutoCorrectResponse>
  adjustTone(text: string, tone: 'formal' | 'casual'): Promise<ToneAdjustResponse>
  
  // Authentication
  register(email: string, password: string): Promise<AuthResponse>
  login(email: string, password: string): Promise<AuthResponse>
  
  // Token management
  getTokens(): Promise<TokenResponse>
  getGuestTokens(): Promise<TokenResponse>
  
  // Document management
  getDocs(): Promise<Document[]>
  saveDoc(title: string, content: string): Promise<Document>
  loadDoc(id: string): Promise<Document>
}
```

**Implementation Details**:
- Use Axios for HTTP requests
- Intercept requests to add authentication headers
- Handle token expiration and refresh
- Implement retry logic for transient failures
- Transform API responses to internal data models

### 2. Text Editor Component

**Purpose**: Main text input area with Thai language support

**Props**:
```typescript
interface EditorProps {
  content: string
  errors: GrammarError[]
  onContentChange: (content: string) => void
  onErrorClick: (error: GrammarError) => void
  readOnly?: boolean
}
```

**Implementation Details**:
- Use contentEditable div or textarea with overlay for highlights
- Maintain cursor position during content updates
- Support standard keyboard shortcuts (Ctrl+C, Ctrl+V, Ctrl+Z, etc.)
- Render Thai text with appropriate fonts (Sarabun, Prompt, or system Thai fonts)
- Implement debouncing for onChange events (300ms)

### 3. Error Highlighting Component

**Purpose**: Visual overlay that displays error underlines

**Props**:
```typescript
interface ErrorHighlightProps {
  text: string
  errors: GrammarError[]
  onErrorClick: (error: GrammarError) => void
}
```

**Implementation Details**:
- Calculate error positions based on character offsets
- Render colored underlines using CSS (red/orange/yellow based on severity)
- Handle overlapping errors by showing highest severity
- Use absolute positioning or inline spans for highlights
- Ensure highlights don't interfere with text selection

### 4. Suggestion Popup Component

**Purpose**: Display correction suggestions when user clicks on errors

**Props**:
```typescript
interface SuggestionPopupProps {
  error: GrammarError | null
  position: { x: number, y: number }
  onSuggestionSelect: (suggestion: string) => void
  onClose: () => void
}
```

**Implementation Details**:
- Position popup near the clicked error
- Display error description and suggestions
- Handle click outside to close
- Animate appearance/disappearance
- Ensure popup stays within viewport bounds

### 5. Error Summary Panel

**Purpose**: Display overview of all errors grouped by severity

**Props**:
```typescript
interface ErrorSummaryProps {
  errors: GrammarError[]
  onErrorClick: (error: GrammarError) => void
}
```

**Implementation Details**:
- Group errors by severity (high, medium, low)
- Display count for each severity level
- Show error snippets with context
- Scroll to error location when clicked
- Display success message when no errors

### 6. Toolbar Component

**Purpose**: Action buttons for auto-correct, tone adjustment, and document operations

**Props**:
```typescript
interface ToolbarProps {
  userTier: 'guest' | 'user' | 'pro'
  onAutoCorrect: () => void
  onToneAdjust: (tone: 'formal' | 'casual') => void
  onSaveDocument: () => void
  isProcessing: boolean
}
```

**Implementation Details**:
- Show/hide buttons based on user tier
- Disable buttons during processing
- Display loading indicators
- Show upgrade prompts for restricted features

### 7. Token Display Component

**Purpose**: Show remaining token count

**Props**:
```typescript
interface TokenDisplayProps {
  tokenCount: number
  isGuest: boolean
}
```

**Implementation Details**:
- Fetch token count on mount and after operations
- Display warning when tokens are low (< 10)
- Show different UI for guest vs authenticated users
- Auto-refresh periodically

### 8. Authentication Components

**Purpose**: Login and registration forms

**LoginForm Props**:
```typescript
interface LoginFormProps {
  onSuccess: (token: string, user: User) => void
  onError: (message: string) => void
}
```

**RegisterForm Props**:
```typescript
interface RegisterFormProps {
  onSuccess: (token: string, user: User) => void
  onError: (message: string) => void
}
```

**Implementation Details**:
- Form validation (email format, password strength)
- Display Thai error messages
- Handle loading states
- Redirect after successful authentication

### 9. Document Management Component

**Purpose**: List, load, and save documents

**Props**:
```typescript
interface DocumentManagerProps {
  documents: Document[]
  onDocumentSelect: (doc: Document) => void
  onDocumentSave: (title: string, content: string) => void
}
```

**Implementation Details**:
- Display document list with titles and timestamps
- Implement search/filter functionality
- Handle document loading and saving
- Show loading states during operations

### 10. Auth Context Provider

**Purpose**: Global authentication state management

**Context Value**:
```typescript
interface AuthContextValue {
  user: User | null
  token: string | null
  userTier: 'guest' | 'user' | 'pro'
  login: (email: string, password: string) => Promise<void>
  register: (email: string, password: string) => Promise<void>
  logout: () => void
  isAuthenticated: boolean
}
```

**Implementation Details**:
- Store token in localStorage
- Validate token on app load
- Provide authentication methods to all components
- Handle token expiration

## Data Models

### GrammarError

```typescript
interface GrammarError {
  id: string
  startOffset: number
  endOffset: number
  severity: 'high' | 'medium' | 'low'
  message: string
  suggestions: string[]
  errorText: string
}
```

### User

```typescript
interface User {
  id: string
  email: string
  tier: 'guest' | 'user' | 'pro'
  tokenCount: number
}
```

### Document

```typescript
interface Document {
  id: string
  title: string
  content: string
  createdAt: string
  updatedAt: string
}
```

### API Response Types

```typescript
interface GrammarCheckResponse {
  errors: Array<{
    start: number
    end: number
    severity: 'high' | 'medium' | 'low'
    message: string
    suggestions: string[]
  }>
  tokensUsed: number
}

interface AutoCorrectResponse {
  correctedText: string
  tokensUsed: number
}

interface ToneAdjustResponse {
  adjustedText: string
  tokensUsed: number
}

interface AuthResponse {
  token: string
  user: {
    id: string
    email: string
    tier: 'user' | 'pro'
  }
}

interface TokenResponse {
  remainingTokens: number
}
```
