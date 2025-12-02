import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

type Example = {
  id: number;
  title: string;
  description: string;
  plainScenario: string;
  engineeredScenario: string;
  techniques: string[];
};

const examples: Example[] = [
  {
    id: 1,
    title: "Example 1: Finding Confusing Assets",
    description: "Demonstrates how plain prompts lead to hallucinations about file names, while engineered prompts verify actual files",
    plainScenario: `❌ PLAIN PROMPT APPROACH:
User: "Find all react logo images"

Plain Agent Response:
"I'll look for react logo images in the assets folder.
Found: react-logo.png
This file should contain the React logo at standard resolution.
For high DPI displays, you probably have react-logo-2x.png and react-logo-3x.png"

PROBLEMS:
- Assumed file naming convention without verification
- Hallucinated @2x/@3x suffix instead of actual @2x/@3x suffix
- No actual file reading or validation`,
    engineeredScenario: `✅ ENGINEERED PROMPT APPROACH:
User: "Find all react logo images"

Engineered Agent Actions:
1. Use Glob MCP: "./assets/**/*.png" to list ALL actual files
2. Read results, filter for "react-logo"
3. Report actual findings

Engineered Agent Response:
"Using Glob to search assets directory...
Found actual files:
- ./assets/images/react-logo.png
- ./assets/images/react-logo@2x.png
- ./assets/images/react-logo@3x.png

Note: Files use @2x/@3x suffix (not -2x/-3x)"

TECHNIQUES USED:
- Glob MCP for file discovery
- Verification before assumptions
- Explicit context gathering`,
    techniques: ["Glob MCP", "File Verification", "No Assumptions"]
  },
  {
    id: 2,
    title: "Example 2: Context-Aware Code Navigation",
    description: "Shows how reading imports prevents incorrect navigation assumptions",
    plainScenario: `❌ PLAIN PROMPT APPROACH:
User: "Where is the WhoIsWatching component used?"

Plain Agent Response:
"WhoIsWatching is probably used in:
- Main layout file
- Profile selection screen
- Maybe settings

Let me check app/_layout.tsx..."

PROBLEMS:
- Made assumptions about usage before reading
- Guessed common patterns without verification
- Might miss actual import locations`,
    engineeredScenario: `✅ ENGINEERED PROMPT APPROACH:
User: "Where is the WhoIsWatching component used?"

Engineered Agent Actions:
1. Use Grep MCP to search for "WhoIsWatching" imports
2. Read each file to understand context
3. Verify actual usage, not assumptions

Engineered Agent Response:
"Searching for WhoIsWatching imports...
Found in:
- app/_layout.tsx:13 (import statement)
- app/_layout.tsx:43 (conditional render when !selectedProfile)
- app/switch-profile.tsx (likely usage)

Reading app/_layout.tsx to understand context...
Component renders when user has no selected profile."

TECHNIQUES USED:
- Grep MCP for code search
- Read MCP for context validation
- Sequential verification`,
    techniques: ["Grep MCP", "Read MCP", "Sequential Verification"]
  },
  {
    id: 3,
    title: "Example 3: Supervised Task Execution",
    description: "Demonstrates validation checkpoints preventing errors",
    plainScenario: `❌ PLAIN PROMPT APPROACH:
User: "Add a new profile avatar option"

Plain Agent Response:
"I'll add a new avatar:
1. Create new asset file
2. Update component
3. Done!"

*Makes changes without validation*

PROBLEMS:
- No planning phase
- No validation checkpoints
- Might create inconsistent naming
- No testing mentioned`,
    engineeredScenario: `✅ ENGINEERED PROMPT APPROACH:
User: "Add a new profile avatar option"

Engineered Agent Actions:
1. TodoWrite: Create planning todos
   - Read existing avatar implementation
   - Identify naming conventions
   - Plan new avatar addition
   - Test integration
2. Read UserContext.tsx to understand profile structure
3. Glob "./assets/**/*avatar*" to see existing patterns
4. Plan, then execute with validation

Engineered Agent Response:
"Creating planning todos...
✓ Todo 1: Research existing avatar implementation
  Reading UserContext.tsx... Found avatar array structure
✓ Todo 2: Identify naming conventions
  Using Glob to find avatar assets... Pattern: avatar-[name].png
✓ Todo 3: Add new avatar following pattern
✓ Todo 4: Test with Playwright MCP"

TECHNIQUES USED:
- TodoWrite for task tracking
- Read MCP for understanding context
- Validation checkpoints
- Testing before completion`,
    techniques: ["TodoWrite MCP", "Validation Checkpoints", "Playwright Testing"]
  },
  {
    id: 4,
    title: "Example 4: MCP-Enhanced vs Plain Operations",
    description: "Shows accurate data retrieval with MCPs vs hallucinations",
    plainScenario: `❌ PLAIN PROMPT APPROACH:
User: "What's in the package.json dependencies?"

Plain Agent Response:
"Based on typical React Native apps, you probably have:
- react-native: ^0.72.0
- expo: ~49.0.0
- react: ^18.2.0
These are common versions for Expo apps."

PROBLEMS:
- Hallucinated version numbers
- Assumed "typical" configuration
- No actual file reading`,
    engineeredScenario: `✅ ENGINEERED PROMPT APPROACH:
User: "What's in the package.json dependencies?"

Engineered Agent Actions:
1. Read MCP: Read ./package.json
2. Parse actual dependencies
3. Report exact versions

Engineered Agent Response:
"Reading package.json...
Actual dependencies:
- react: 18.2.0 (exact version)
- react-native: 0.74.5 (exact version)
- expo: 51.0.38 (exact version)
- expo-router: 3.5.23
- styled-components: 6.1.13
[...and 20 more dependencies]"

TECHNIQUES USED:
- Read MCP for accurate file content
- No assumptions or hallucinations
- Exact data reporting`,
    techniques: ["Read MCP", "Data Verification", "Zero Assumptions"]
  },
  {
    id: 5,
    title: "Example 5: Hallucination Prevention via Explicit Validation",
    description: "Demonstrates how explicit file reading prevents wrong assumptions",
    plainScenario: `❌ PLAIN PROMPT APPROACH:
User: "What's the difference between icon.png and adaptive-icon.png?"

Plain Agent Response:
"icon.png is the standard app icon (1024x1024)
adaptive-icon.png is the Android adaptive icon (512x512)
They're probably the same image at different resolutions."

PROBLEMS:
- Assumed standard icon sizes without checking
- Guessed platform-specific formats
- Assumed "same image" without verification`,
    engineeredScenario: `✅ ENGINEERED PROMPT APPROACH:
User: "What's the difference between icon.png and adaptive-icon.png?"

Engineered Agent Actions:
1. Glob MCP: Find both files
2. Bash: Check actual file properties
   file ./assets/images/icon.png
   file ./assets/images/adaptive-icon.png
3. Read app.json to understand usage
4. Report factual differences

Engineered Agent Response:
"Using Glob to locate files...
Found:
- ./assets/images/icon.png
- ./assets/images/adaptive-icon.png

Checking file properties...
icon.png: PNG image data, 1024 x 1024
adaptive-icon.png: PNG image data, 1024 x 1024

Reading app.json for usage context...
- icon.png: Used as main app icon
- adaptive-icon.png: Used for Android adaptive icons (foreground layer)

Both are same resolution but serve different platform purposes."

TECHNIQUES USED:
- Glob MCP for file discovery
- Bash for file metadata
- Read MCP for configuration context
- Multi-source validation`,
    techniques: ["Glob MCP", "Bash Verification", "Multi-source Validation"]
  }
];

export default function PromptExamplesScreen() {
  const router = useRouter();
  const [selectedExample, setSelectedExample] = useState<Example | null>(null);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Prompt Engineering Examples</Text>
        <Text style={styles.subtitle}>How Context & MCPs Prevent Hallucinations</Text>
      </View>

      <ScrollView style={styles.scrollView}>
        {examples.map((example) => (
          <View key={example.id} style={styles.exampleCard}>
            <TouchableOpacity
              onPress={() => setSelectedExample(selectedExample?.id === example.id ? null : example)}
              style={styles.exampleHeader}
            >
              <Text style={styles.exampleTitle}>{example.title}</Text>
              <Text style={styles.exampleDescription}>{example.description}</Text>
            </TouchableOpacity>

            {selectedExample?.id === example.id && (
              <View style={styles.exampleContent}>
                <View style={styles.scenarioSection}>
                  <Text style={styles.scenarioTitle}>Plain Prompt Scenario:</Text>
                  <Text style={styles.scenarioText}>{example.plainScenario}</Text>
                </View>

                <View style={styles.divider} />

                <View style={styles.scenarioSection}>
                  <Text style={styles.scenarioTitle}>Engineered Prompt Scenario:</Text>
                  <Text style={styles.scenarioText}>{example.engineeredScenario}</Text>
                </View>

                <View style={styles.techniquesSection}>
                  <Text style={styles.techniquesTitle}>Key Techniques:</Text>
                  {example.techniques.map((technique, idx) => (
                    <Text key={idx} style={styles.techniqueItem}>• {technique}</Text>
                  ))}
                </View>
              </View>
            )}
          </View>
        ))}

        <View style={styles.summarySection}>
          <Text style={styles.summaryTitle}>Key Takeaways</Text>
          <Text style={styles.summaryText}>
            1. Always use MCPs (Glob, Read, Grep, Bash) to verify assumptions{'\n'}
            2. Plan with TodoWrite before executing complex tasks{'\n'}
            3. Validate context before making changes{'\n'}
            4. Test with Playwright MCP to ensure correctness{'\n'}
            5. Never hallucinate file names, versions, or code structure
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    padding: 20,
    paddingTop: 60,
    backgroundColor: '#141414',
  },
  backButton: {
    marginBottom: 10,
  },
  backButtonText: {
    color: '#fff',
    fontSize: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#999',
  },
  scrollView: {
    flex: 1,
  },
  exampleCard: {
    backgroundColor: '#1a1a1a',
    margin: 16,
    borderRadius: 8,
    overflow: 'hidden',
  },
  exampleHeader: {
    padding: 16,
  },
  exampleTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  exampleDescription: {
    fontSize: 14,
    color: '#999',
  },
  exampleContent: {
    padding: 16,
    paddingTop: 0,
  },
  scenarioSection: {
    marginBottom: 16,
  },
  scenarioTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#E50914',
    marginBottom: 8,
  },
  scenarioText: {
    fontSize: 12,
    color: '#ccc',
    fontFamily: 'monospace',
    backgroundColor: '#0a0a0a',
    padding: 12,
    borderRadius: 4,
    lineHeight: 18,
  },
  divider: {
    height: 1,
    backgroundColor: '#333',
    marginVertical: 16,
  },
  techniquesSection: {
    marginTop: 16,
    padding: 12,
    backgroundColor: '#0a0a0a',
    borderRadius: 4,
  },
  techniquesTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 8,
  },
  techniqueItem: {
    fontSize: 13,
    color: '#4CAF50',
    marginBottom: 4,
  },
  summarySection: {
    margin: 16,
    padding: 16,
    backgroundColor: '#E50914',
    borderRadius: 8,
  },
  summaryTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
  },
  summaryText: {
    fontSize: 14,
    color: '#fff',
    lineHeight: 22,
  },
});
