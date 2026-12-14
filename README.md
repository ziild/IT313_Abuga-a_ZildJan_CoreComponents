# Student Directory Viewer (IT 313 – Lab 6)

## Problem
A React Native (Expo) student directory screen for academic advising that lets an adviser browse a scrollable list of students, search by name (case-insensitive), and toggle a "Flag for Advising" status on each student.

## Component Structure
- **`StudentCard` (`components/StudentCard.tsx`)**: Presentational component receiving `id`, `name`, `year`, `photoUrl`, `flagged`, and `onToggleFlag` as props. Uses `View` (Flexbox row), `Image` (explicit width/height and rounded corners), `Text`, and a `Pressable` flag button with a `({ pressed }) => ...` style function.
- **`StudentDirectory` (`components/StudentDirectory.tsx`)**: Parent container holding `students` and `query` in state, rendering a controlled `TextInput` for live search filtering, updating each student's `flagged` state via `toggleFlag`, and rendering each `StudentCard` inside a `ScrollView` with `key={student.id}`.

## How to Run
1. Install dependencies:
   ```bash
   npm install
