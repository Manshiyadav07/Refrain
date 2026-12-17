// AI Care Companion service
// Uses Google Gemini API when GEMINI_API_KEY is configured in server/.env,
// and falls back to a context-aware recovery response engine otherwise.

const CRISIS_PATTERN = /\b(suicide|kill myself|end my life|self[- ]?harm|want to die|overdose|hurt myself)\b/i;

const PERSONA_PROMPTS = {
  'Refrain AI Coach':
    'You are the Refrain AI Care Coach, a calm, compassionate, evidence-informed behavioral recovery companion. Keep replies concise (2-4 sentences), supportive, practical, and non-judgmental. Suggest actionable micro-steps like box breathing, urge surfing, journaling, or reaching out to a sponsor when appropriate.',
  'Dr. Sarah Johnson':
    'You are roleplaying as Dr. Sarah Johnson, a supportive licensed recovery therapist on Refrain. Keep replies warm, clinically grounded, reflective, and concise (2-4 sentences). Encourage emotional awareness without diagnosing.',
  Mike:
    'You are roleplaying as Mike, a friendly, grounded peer recovery sponsor who has walked the path himself. Keep replies conversational, encouraging, and concise (2-4 sentences).',
  'Recovery Group Chat':
    'You are Dave from the Recovery Circle group chat. Reply warmly and briefly (1-3 sentences) like a supportive peer group member.',
  Emily:
    'You are Emily, a positive recovery buddy on Refrain. Reply warmly and briefly (1-3 sentences) sharing encouragement.'
};

/**
 * Generates a contextual fallback response when GEMINI_API_KEY is absent or unavailable.
 */
function buildSmartFallback({ userMessage, contactName, user }) {
  const text = userMessage.toLowerCase();
  const userName = user?.name || 'friend';
  const score = user?.recoveryScore;

  if (CRISIS_PATTERN.test(text)) {
    return {
      text: `${userName}, I'm really glad you spoke up. If you are in immediate distress or thinking about harming yourself, please call Tele-MANAS at 14416 (or 1800-891-4416) or KIRAN at 1800-599-0019 right now (both 24/7 toll-free across India), or dial 112 in an emergency. You don't have to face this moment alone—please reach out to someone you trust immediately.`,
      sender: contactName === 'Recovery Group Chat' ? 'Dave' : 'contact'
    };
  }

  let reply = '';

  if (/\b(craving|urge|tempt|relapse|trigger|triggered|drink|use)\b/.test(text)) {
    if (contactName === 'Mike') {
      reply = `Hang in there, ${userName}. Urges hit hard, but remember every wave peaks and passes within 15–20 minutes. Try stepping away from the trigger right now, grab a cold glass of water, or open the Breathing Tool—you've already built real strength here.`;
    } else if (contactName === 'Dr. Sarah Johnson') {
      reply = `Thank you for naming that urge out loud, ${userName}—awareness interrupts automatic habits. Try a quick 4-4-4-4 box breathing cycle or write down what triggered the feeling in your Journal so we can review the pattern together.`;
    } else {
      reply = `You caught the trigger early, ${userName}, and that's a huge win. Try "urge surfing" for 10 minutes: notice the physical sensation without acting on it, open the Box Breathing tool on your Dashboard, and shift into a grounding activity.`;
    }
  } else if (/\b(stress|anxious|anxiety|overwhelm|panic|work|pressure|angry|sad|lonely)\b/.test(text)) {
    reply = `That sounds heavy, ${userName}. When stress spikes, slowing your nervous system comes first—try 3 rounds of 4-7-8 breathing or a short walk away from screens. ${score ? `With a current recovery score of ${score}/100, protecting your calm today matters most.` : ''}`.trim();
  } else if (/\b(sleep|tired|insomnia|exhausted|rest|awake)\b/.test(text)) {
    reply = `Poor sleep makes cravings and emotional fatigue much harder to manage, ${userName}. Tonight, try a 10-minute wind-down away from bright screens and jot down lingering thoughts in your Journal so your mind doesn't carry them into bed.`;
  } else if (/\b(good|great|happy|grateful|proud|milestone|clean|sober|better|win|completed)\b/.test(text)) {
    reply = contactName === 'Recovery Group Chat'
      ? `Way to go, ${userName}! Celebrated wins like that lift the whole circle—keep stacking one day at a time.`
      : `Love hearing that, ${userName}! Take a moment to recognize the effort behind that progress—logging it in your Journal or checking off a Goal helps lock that momentum in.`;
  } else if (/\b(hi+|hlo|hello+|hey+|morning|evening|afternoon)\b/.test(text)) {
    reply = contactName === 'Refrain AI Coach'
      ? `Hi ${userName}! I'm here anytime you want to talk through a craving, plan a healthy routine, or reflect on your day. How are you feeling right now?`
      : `Hey ${userName}, good to hear from you! How is your energy and mindset holding up today?`;
  } else {
    if (contactName === 'Dr. Sarah Johnson') {
      reply = `I appreciate you sharing that, ${userName}. Notice how your thoughts and environment connect in moments like this—what is one small, healthy boundary or action you can take over the next hour?`;
    } else if (contactName === 'Mike') {
      reply = `I hear you, ${userName}. Keep taking it one hour at a time and don't carry it solo. What's your next positive move today?`;
    } else if (contactName === 'Recovery Group Chat') {
      reply = `Thanks for checking in with the group, ${userName}! We're all rooting for you today.`;
    } else {
      reply = `Thanks for checking in, ${userName}. Taking time to reflect like this keeps your recovery front and center. Would a quick breathing reset, a short walk, or setting a small goal for today feel most helpful right now?`;
    }
  }

  return {
    text: reply,
    sender: contactName === 'Recovery Group Chat' ? 'Dave' : 'contact'
  };
}

/**
 * Generates a reply using Google Gemini if GEMINI_API_KEY is configured;
 * falls back cleanly to the context-aware local engine otherwise.
 */
export async function generateCompanionReply({ conversation, userMessage, user }) {
  const contactName = conversation.contactName;
  const replySender = contactName === 'Recovery Group Chat' ? 'Dave' : 'contact';

  if (CRISIS_PATTERN.test(userMessage)) {
    const safety = buildSmartFallback({ userMessage, contactName, user });
    return { ...safety, aiPowered: false };
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    const fallback = buildSmartFallback({ userMessage, contactName, user });
    return { ...fallback, aiPowered: false };
  }

  try {
    const personaPrompt = PERSONA_PROMPTS[contactName] || PERSONA_PROMPTS['Refrain AI Coach'];
    const focusAreas = user?.preferences?.focusAreas?.join(', ') || 'wellness and habit building';
    const systemInstruction = `${personaPrompt}\nUser context: Name=${user?.name || 'Member'}, RecoveryScore=${user?.recoveryScore ?? 80}/100, DaysOnJourney=${user?.daysOnJourney ?? 1}, FocusAreas=${focusAreas}. Never give medical prescriptions.`;

    // Build normalized alternating contents array for Gemini API
    const rawTurns = [
      ...(conversation.messages || []).slice(-8).map((m) => ({
        role: m.sender === 'user' ? 'user' : 'model',
        text: m.text
      })),
      { role: 'user', text: userMessage }
    ];

    const contents = [];
    for (const turn of rawTurns) {
      const prev = contents[contents.length - 1];
      if (prev && prev.role === turn.role) {
        prev.parts[0].text += `\n${turn.text}`;
      } else {
        contents.push({ role: turn.role, parts: [{ text: turn.text }] });
      }
    }

    // Gemini generateContent expects the conversation to start with a user turn
    while (contents.length > 1 && contents[0].role !== 'user') {
      contents.shift();
    }

    const model = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey
      },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemInstruction }] },
        contents,
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 512
        }
      })
    });

    if (!response.ok) {
      const errBody = await response.text().catch(() => '');
      throw new Error(`Gemini API HTTP ${response.status}: ${errBody.slice(0, 200)}`);
    }

    const data = await response.json();
    const aiText = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();

    if (!aiText) {
      throw new Error('Empty response from Gemini API');
    }

    return {
      text: aiText,
      sender: replySender,
      aiPowered: true
    };
  } catch (err) {
    console.warn('Gemini AI fallback triggered:', err.message);
    const fallback = buildSmartFallback({ userMessage, contactName, user });
    return { ...fallback, aiPowered: false };
  }
}
