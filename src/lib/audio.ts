type AudioSessionNavigator = Navigator & {
  audioSession?: { type: string };
};

type WebkitAudioWindow = Window & {
  webkitAudioContext?: typeof AudioContext;
};

export type AudioContextRef = { current: AudioContext | null };

const getAudioContextConstructor = (): typeof AudioContext | null => {
  if (typeof window === 'undefined') return null;
  return window.AudioContext || (window as WebkitAudioWindow).webkitAudioContext || null;
};

/**
 * iOS Safari classifies Web Audio as "ambient" audio by default, which means
 * the hardware ring/silent switch mutes it. Opting into the media playback
 * session keeps the instrument audible even when the phone is on silent.
 */
const enablePlaybackAudioSession = (): void => {
  if (typeof navigator === 'undefined') return;
  try {
    const session = (navigator as AudioSessionNavigator).audioSession;
    if (session && session.type !== 'playback') {
      session.type = 'playback';
    }
  } catch {
    // Safari versions without the Audio Session API; nothing to do.
  }
};

/**
 * Returns a usable AudioContext, creating it on demand and nudging it out of
 * the states Safari leaves it in after Siri, calls, or backgrounding.
 * Must be called from inside a real user gesture on iOS.
 */
export const getAudioContext = (ref: AudioContextRef): AudioContext | null => {
  try {
    const Ctor = getAudioContextConstructor();
    if (!Ctor) return null;

    enablePlaybackAudioSession();

    if (!ref.current || ref.current.state === 'closed') {
      ref.current = new Ctor();
    }

    const ctx = ref.current;
    if (ctx.state !== 'running') {
      // Safari can also report the non-standard "interrupted" state here.
      void ctx.resume().catch(() => {
        // Still locked until the next user gesture; the caller will retry.
      });
    }
    return ctx;
  } catch {
    return null;
  }
};

/**
 * Resolves true once the context is actually running. Call this from a real
 * user gesture (touchstart / pointerdown / click) so iOS allows the resume.
 */
export const resumeAudioContext = async (ctx: AudioContext): Promise<boolean> => {
  if (ctx.state === 'running') return true;
  try {
    await ctx.resume();
  } catch {
    return false;
  }
  // Read after the await and widen: Safari may also report "interrupted".
  const resumedState: string = ctx.state;
  return resumedState === 'running';
};
