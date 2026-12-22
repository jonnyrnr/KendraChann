import React, { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PauseIcon, MusicIcon } from './Icons';

// Ambient background music synthesized in the browser (the old remote MP3 link was dead).
// A slow, detuned pad that drifts between two chords; starts and stops on tap.
class AmbientPad {
    ctx: AudioContext | null = null; out: GainNode | null = null; nodes: AudioScheduledSourceNode[] = []; timer = 0;
    start() {
        const AC = window.AudioContext || (window as any).webkitAudioContext;
        if (!this.ctx) this.ctx = new AC();
        const ctx = this.ctx; void ctx.resume();
        this.out = ctx.createGain(); this.out.gain.value = 0;
        const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900;
        this.out.connect(ctx.destination); lp.connect(this.out);
        const chords = [[110, 164.81, 220, 277.18], [98, 146.83, 196, 246.94]];
        const oscs = chords[0].map((f) => { const o = ctx.createOscillator(); o.type = 'triangle'; o.frequency.value = f; o.detune.value = (Math.random() - 0.5) * 12; const g = ctx.createGain(); g.gain.value = 0.06; o.connect(g); g.connect(lp); o.start(); return o; });
        const lfo = ctx.createOscillator(); lfo.frequency.value = 0.07; const lg = ctx.createGain(); lg.gain.value = 400; lfo.connect(lg); lg.connect(lp.frequency); lfo.start();
        this.nodes = [...oscs, lfo];
        this.out.gain.setTargetAtTime(0.5, ctx.currentTime, 1.5);
        let i = 0;
        this.timer = window.setInterval(() => { i = 1 - i; oscs.forEach((o, k) => o.frequency.setTargetAtTime(chords[i][k], ctx.currentTime, 2)); }, 8000);
    }
    stop() {
        if (!this.ctx || !this.out) return;
        const ctx = this.ctx, nodes = this.nodes, out = this.out;
        out.gain.setTargetAtTime(0, ctx.currentTime, 0.4);
        window.clearInterval(this.timer);
        setTimeout(() => { nodes.forEach(n => { try { n.stop(); } catch { /* */ } }); out.disconnect(); }, 1500);
        this.nodes = [];
    }
}

const AudioPlayer: React.FC = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const pad = useRef(new AmbientPad());
    useEffect(() => () => pad.current.stop(), []);
    const togglePlayPause = () => {
        if (isPlaying) { pad.current.stop(); setIsPlaying(false); }
        else { pad.current.start(); setIsPlaying(true); }
    };

    return (
        <div className="flex items-center">
             <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={togglePlayPause}
                className="p-2.5 rounded-full bg-gray-800/50 text-purple-300 hover:bg-purple-900/50 transition-colors border border-white/10"
                aria-label={isPlaying ? "Pause background music" : "Play background music"}
                title="Toggle background music"
            >
                <AnimatePresence mode="wait" initial={false}>
                    {isPlaying ? (
                        <motion.div
                            key="pause"
                            initial={{ opacity: 0, scale: 0.5, rotate: -90 }}
                            animate={{ opacity: 1, scale: 1, rotate: 0 }}
                            exit={{ opacity: 0, scale: 0.5, rotate: 90 }}
                            transition={{ duration: 0.2 }}
                        >
                            <PauseIcon className="w-5 h-5" />
                        </motion.div>
                    ) : (
                         <motion.div
                            key="play"
                            initial={{ opacity: 0, scale: 0.5, rotate: 90 }}
                            animate={{ opacity: 1, scale: 1, rotate: 0 }}
                            exit={{ opacity: 0, scale: 0.5, rotate: -90 }}
                            transition={{ duration: 0.2 }}
                        >
                            <MusicIcon className="w-5 h-5" />
                         </motion.div>
                    )}
                </AnimatePresence>
            </motion.button>
        </div>
    );
};

export default AudioPlayer;