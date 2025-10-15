import { EmotionRecord } from "./types";

export const MOCK_EMOTION_HISTORY: EmotionRecord[] = [
    {
        id: "1",
        userId: "mock-user",
        input: "Feeling great about my progress!",
        emotion: "happy",
        feedback: "That's fantastic to hear! Keep up the amazing work and ride that wave of positivity.",
        timestamp: Date.now() - 1000 * 60 * 60 * 24 * 2
    },
    {
        id: "2",
        userId: "mock-user",
        input: "I don't get this topic at all.",
        emotion: "confused",
        feedback: "It's completely normal to feel confused sometimes. Let's try breaking it down into smaller pieces.",
        timestamp: Date.now() - 1000 * 60 * 60 * 24 * 5
    },
    {
        id: "3",
        userId: "mock-user",
        input: "This is frustrating.",
        emotion: "angry",
        feedback: "I understand this can be frustrating. Take a short break, and let's approach this with a fresh perspective.",
        timestamp: Date.now() - 1000 * 60 * 60 * 24 * 7
    },
    {
        id: "4",
        userId: "mock-user",
        input: "Finished the module.",
        emotion: "neutral",
        feedback: "Great, you've completed the module. Let's move on to the next challenge and keep the momentum going.",
        timestamp: Date.now() - 1000 * 60 * 60 * 24 * 8
    },
     {
        id: "5",
        userId: "mock-user",
        input: "Had a tough day.",
        emotion: "sad",
        feedback: "I'm sorry to hear that. Remember that every day is a new opportunity to learn and grow.",
        timestamp: Date.now() - 1000 * 60 * 60 * 24 * 10
    }
];
