import type { YouTubePlan, VideoIdeaDetails } from '../types';
import { geminiJSON, geminiText, hasGeminiKey, errorText } from '../lib/gemini';

// Gemini via REST with the visitor's key (🔑 button). Types are plain schema strings.
const Type = { OBJECT: 'OBJECT', STRING: 'STRING', ARRAY: 'ARRAY', NUMBER: 'NUMBER', INTEGER: 'INTEGER', BOOLEAN: 'BOOLEAN' } as const;

const ORACLE = [
  'The cards turn toward patience: what you are waiting on is moving, just more quietly than you would like.',
  'A door you thought was closed is only resting. Knock once more, gently, and listen for the answer.',
  'Your intuition already chose; the question is whether you will trust it out loud.',
  'Release the version of this that has to be perfect. The simpler path is the true one.',
];

/** Returns an async iterable of {text} chunks (same shape the UI already reads). */
export const getPsychicReading = async (question: string) => {
    const one = (text: string) => ({ async *[Symbol.asyncIterator]() { yield { text }; } });
    if (!hasGeminiKey()) {
        return one(ORACLE[Math.abs([...question].reduce((h, c) => h * 31 + c.charCodeAt(0), 7)) % ORACLE.length] + '\n\n(Built-in demo reading. Add a Gemini key with the 🔑 button for a personal AI reading.)');
    }
    try {
        const text = await geminiText(question, { system: "You are 'The Digital Oracle' for The Enigma Channel: mystical, wise, kind. Reply in 2-3 sentences, for entertainment, no preamble.", temperature: 0.9, maxOutputTokens: 250 });
        return one(text.trim());
    } catch (error) {
        throw new Error(`The Digital Oracle could not answer: ${errorText(error)}`);
    }
};


const planSchema = {
    type: Type.OBJECT,
    properties: {
        channelBranding: {
            type: Type.OBJECT,
            properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                nameIdeas: { type: Type.ARRAY, items: { type: Type.STRING } },
                taglineIdeas: { type: Type.ARRAY, items: { type: Type.STRING } },
                visualIdentity: { type: Type.STRING },
            },
        },
        contentStrategy: {
            type: Type.OBJECT,
            properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                contentPillars: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            pillar: { type: Type.STRING },
                            ideas: { type: Type.ARRAY, items: { type: Type.STRING } },
                        },
                    },
                },
                videoFormats: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
        },
        videoIdeas: {
            type: Type.OBJECT,
            properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                ideas: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            title: { type: Type.STRING },
                            description: { type: Type.STRING },
                        },
                    },
                },
            },
        },
        automationWorkflow: {
            type: Type.OBJECT,
            properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                steps: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            step: { type: Type.STRING },
                            details: { type: Type.STRING },
                            tools: { type: Type.ARRAY, items: { type: Type.STRING } },
                        },
                    },
                },
            },
        },
        socialMediaPromotion: {
            type: Type.OBJECT,
            properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                twitterPosts: { type: Type.ARRAY, items: { type: Type.STRING } },
                instagramCaptions: { type: Type.ARRAY, items: { type: Type.STRING } },
                tiktokIdeas: { type: Type.ARRAY, items: { type: Type.STRING } },
                facebookPosts: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
        },
        trafficGeneration: {
            type: Type.OBJECT,
            properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                strategies: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            strategy: { type: Type.STRING },
                            details: { type: Type.STRING },
                        },
                    },
                },
            },
        },
        monetization: {
            type: Type.OBJECT,
            properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                methods: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            method: { type: Type.STRING },
                            details: { type: Type.STRING },
                            cta: { type: Type.STRING },
                        },
                    },
                },
            },
        },
        merchandiseOfferings: {
            type: Type.OBJECT,
            properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                products: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            product: { type: Type.STRING },
                            details: { type: Type.STRING },
                            fulfillment: { type: Type.STRING },
                        },
                    },
                },
            },
        },
    },
};

export const generateYouTubePlan = async (request: string): Promise<YouTubePlan> => {
    const prompt = `Analyze the following request for a new YouTube channel and generate a comprehensive business and content plan. The channel will focus on psychic abilities, tarot, art, and "witchy" topics. Provide actionable strategies for content, automation, traffic, and monetization. For each monetization method, also provide a specific, actionable call to action (CTA) that the creator can use in their videos. Generate a dedicated section with 5-7 specific, creative, and trend-aware video ideas, each with an engaging title and a brief description. Also generate a social media promotion plan with specific post ideas for Twitter, Instagram, TikTok, and Facebook to drive traffic to the YouTube channel. Finally, suggest a list of merchandise and sacred offerings the creator could sell. For each item, suggest a practical fulfillment method (e.g., 'Print-on-Demand' for custom tarot decks and art, 'Handmade', 'Dropshipping' for crystals). Ensure the entire plan is detailed, practical, and inspiring.

    User's Request: "${request}"`;

    try {
        if (!hasGeminiKey()) throw new Error('This tool needs a Gemini API key: tap 🔑 Add AI key (bottom-right) and paste one from aistudio.google.com.');
        const jsonText = JSON.stringify(await geminiJSON(prompt, { system: "You are a world-class YouTube growth strategist and content automation expert with a deep understanding of esoteric and spiritual niches. Your goal is to create a comprehensive, actionable plan for launching and growing a successful YouTube channel. The plan should be structured, detailed, and encouraging. Respond in the requested JSON format.", schema: planSchema as object }));
        const parsedPlan = JSON.parse(jsonText) as YouTubePlan;
        
        return parsedPlan;

    } catch (error) {
        console.error("Error generating YouTube plan with Gemini:", error);
        if (error instanceof Error) {
            if (error.name === 'SyntaxError' || error.message.toLowerCase().includes('json')) {
                throw new Error("The AI's response was not in the expected format. This can be a temporary issue. Please try generating the plan again.");
            }
            throw new Error(error.message);
        }
        throw new Error("An unknown error occurred while generating the plan. Please try again.");
    }
};

const videoIdeaDetailsSchema = {
    type: Type.OBJECT,
    properties: {
        scriptOutline: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Key talking points or a brief script outline." },
        visualSuggestions: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Ideas for B-roll, on-screen graphics, or filming style." },
        cta: { type: Type.STRING, description: "A specific call-to-action for the end of this video." },
        followUpPrompts: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Related prompts for further AI generation." },
        seoSuggestions: {
            type: Type.OBJECT,
            properties: {
                keywords: { type: Type.ARRAY, items: { type: Type.STRING }, description: "A list of 5-7 relevant SEO keywords." },
                tags: { type: Type.ARRAY, items: { type: Type.STRING }, description: "A list of 10-15 relevant YouTube tags." },
                optimalLength: { type: Type.STRING, description: "A suggestion for the optimal video length, e.g., '8-12 minutes'." },
            }
        }
    }
};

export const getVideoIdeaDetails = async (channelRequest: string, videoTitle: string, videoDescription: string): Promise<VideoIdeaDetails> => {
    const prompt = `Based on a YouTube channel concept described as "${channelRequest}", expand on the following video idea:
    - Title: "${videoTitle}"
    - Description: "${videoDescription}"

    Generate a detailed breakdown for this video. Provide:
    1.  A brief script outline with 3-5 key talking points.
    2.  3-4 suggestions for visuals, B-roll, or on-screen graphics.
    3.  A specific call-to-action (CTA) suitable for the end of this video.
    4.  2-3 related prompts that could be used to generate more content with another AI.
    5.  A set of SEO suggestions including: a list of 5-7 relevant keywords, a list of 10-15 relevant YouTube tags, and a suggestion for the optimal video length (e.g., "8-12 minutes").

    Keep the response concise and actionable.`;

    try {
        if (!hasGeminiKey()) throw new Error('This tool needs a Gemini API key: tap 🔑 Add AI key (bottom-right) and paste one from aistudio.google.com.');
        const jsonText = JSON.stringify(await geminiJSON(prompt, { system: "You are a creative YouTube producer and SEO expert. Your task is to flesh out a video concept with practical, creative details and actionable SEO advice to improve discoverability. Respond in the requested JSON format.", schema: videoIdeaDetailsSchema as object }));
        return JSON.parse(jsonText) as VideoIdeaDetails;
    } catch (error) {
        console.error("Error generating video idea details:", error);
        throw new Error(error instanceof Error ? error.message : "The oracle could not provide deeper insights for this idea. Please try again.");
    }
};