'use client';
import { useEffect, useRef, useState } from 'react';
import styles from './page.module.css';

export default function Home() {
  const [animationStage, setAnimationStage] = useState('driving');
  const audioContextRef = useRef(null);

  useEffect(() => {
    // Initialize Web Audio API for sound effects
    audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();

    const timeline = [
      { stage: 'driving', duration: 2000 },
      { stage: 'human-walking', duration: 2000 },
      { stage: 'stopping', duration: 1000 },
      { stage: 'scolding', duration: 4000 },
      { stage: 'human-embarrassed', duration: 2000 },
      { stage: 'driving-away', duration: 2000 }
    ];

    let currentIndex = 0;
    let timeout;

    const runTimeline = () => {
      if (currentIndex < timeline.length) {
        setAnimationStage(timeline[currentIndex].stage);
        playSound(timeline[currentIndex].stage);
        timeout = setTimeout(() => {
          currentIndex++;
          runTimeline();
        }, timeline[currentIndex].duration);
      } else {
        // Loop the animation
        currentIndex = 0;
        runTimeline();
      }
    };

    runTimeline();

    return () => clearTimeout(timeout);
  }, []);

  const playSound = (stage) => {
    if (!audioContextRef.current) return;

    const ctx = audioContextRef.current;
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    switch(stage) {
      case 'stopping':
        // Screech sound
        oscillator.frequency.setValueAtTime(800, ctx.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 0.3);
        gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
        oscillator.start(ctx.currentTime);
        oscillator.stop(ctx.currentTime + 0.3);
        break;
      case 'scolding':
        // Angry monkey sounds
        for (let i = 0; i < 3; i++) {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.frequency.setValueAtTime(300 + Math.random() * 400, ctx.currentTime + i * 0.4);
          gain.gain.setValueAtTime(0.2, ctx.currentTime + i * 0.4);
          gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + i * 0.4 + 0.3);
          osc.start(ctx.currentTime + i * 0.4);
          osc.stop(ctx.currentTime + i * 0.4 + 0.3);
        }
        break;
    }
  };

  return (
    <div className={styles.scene}>
      {/* Night sky with stars */}
      <div className={styles.sky}>
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className={styles.star}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 60}%`,
              animationDelay: `${Math.random() * 3}s`
            }}
          />
        ))}
      </div>

      {/* Street lights */}
      <div className={styles.streetLight} style={{ left: '15%' }}>
        <div className={styles.lightPole} />
        <div className={styles.lightGlow} />
      </div>
      <div className={styles.streetLight} style={{ left: '85%' }}>
        <div className={styles.lightPole} />
        <div className={styles.lightGlow} />
      </div>

      {/* Road */}
      <div className={styles.road}>
        <div className={styles.roadLine} style={{ left: '25%' }} />
        <div className={styles.roadLine} style={{ left: '50%' }} />
        <div className={styles.roadLine} style={{ left: '75%' }} />
      </div>

      {/* Buildings in background */}
      <div className={styles.buildings}>
        <div className={styles.building} style={{ left: '5%', height: '200px' }} />
        <div className={styles.building} style={{ left: '20%', height: '150px' }} />
        <div className={styles.building} style={{ left: '40%', height: '180px' }} />
        <div className={styles.building} style={{ left: '60%', height: '160px' }} />
        <div className={styles.building} style={{ left: '80%', height: '190px' }} />
      </div>

      {/* Car with monkey */}
      <div className={`${styles.car} ${styles[animationStage]}`}>
        <div className={styles.carBody}>
          <div className={styles.carRoof} />
          <div className={styles.carWindow} />
          <div className={styles.carDoor} />
        </div>
        <div className={styles.wheel} style={{ left: '15%' }} />
        <div className={styles.wheel} style={{ left: '65%' }} />

        {/* Monkey driver */}
        <div className={`${styles.monkey} ${animationStage === 'scolding' ? styles.monkeyScolding : ''}`}>
          <div className={styles.monkeyHead}>
            <div className={styles.monkeyEar} style={{ left: '5px' }} />
            <div className={styles.monkeyEar} style={{ right: '5px' }} />
            <div className={styles.monkeyFace}>
              <div className={styles.monkeyEye} style={{ left: '15px' }}>
                <div className={`${styles.monkeyPupil} ${animationStage === 'scolding' ? styles.angryEye : ''}`} />
              </div>
              <div className={styles.monkeyEye} style={{ right: '15px' }}>
                <div className={`${styles.monkeyPupil} ${animationStage === 'scolding' ? styles.angryEye : ''}`} />
              </div>
              <div className={styles.monkeyNose} />
              <div className={`${styles.monkeyMouth} ${animationStage === 'scolding' ? styles.monkeyMouthScolding : ''}`} />
            </div>
          </div>
          {/* Waving arm */}
          <div className={`${styles.monkeyArm} ${animationStage === 'scolding' ? styles.monkeyArmWaving : ''}`}>
            <div className={styles.monkeyHand} />
          </div>
        </div>
      </div>

      {/* Human pedestrian */}
      <div className={`${styles.human} ${styles[`human-${animationStage}`]}`}>
        <div className={styles.humanHead}>
          <div className={styles.humanEye} style={{ left: '20px' }}>
            <div className={`${styles.humanPupil} ${animationStage === 'human-embarrassed' ? styles.embarrassedEye : ''}`} />
          </div>
          <div className={styles.humanEye} style={{ right: '20px' }}>
            <div className={`${styles.humanPupil} ${animationStage === 'human-embarrassed' ? styles.embarrassedEye : ''}`} />
          </div>
          <div className={`${styles.humanMouth} ${animationStage === 'human-embarrassed' ? styles.humanMouthEmbarrassed : ''}`} />
          {animationStage === 'human-embarrassed' && (
            <div className={styles.sweatDrop} />
          )}
        </div>
        <div className={styles.humanBody} />
        <div className={styles.humanLeg} style={{ left: '15px' }} />
        <div className={styles.humanLeg} style={{ right: '15px' }} />
        <div className={`${styles.humanArm} ${animationStage === 'human-walking' || animationStage === 'human-embarrassed' ? styles.humanArmWobble : ''}`} style={{ left: '0' }} />
        <div className={`${styles.humanArm} ${animationStage === 'human-walking' || animationStage === 'human-embarrassed' ? styles.humanArmWobble : ''}`} style={{ right: '0' }} />
      </div>

      {/* Speech bubbles */}
      {animationStage === 'scolding' && (
        <div className={styles.speechBubble}>
          <div className={styles.bubbleText}>
            HEY! WATCH<br/>WHERE YOU'RE<br/>GOING! 🐵💢
          </div>
          <div className={styles.bubbleTail} />
        </div>
      )}

      {/* Exclamation marks */}
      {(animationStage === 'stopping' || animationStage === 'scolding') && (
        <>
          <div className={styles.exclamation} style={{ left: '45%', top: '35%' }}>!</div>
          <div className={styles.exclamation} style={{ left: '55%', top: '30%', animationDelay: '0.2s' }}>!</div>
        </>
      )}

      {/* Stage indicator */}
      <div className={styles.stageIndicator}>
        Scene: {animationStage.replace('-', ' ').toUpperCase()}
      </div>
    </div>
  );
}
