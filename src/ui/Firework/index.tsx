import React from 'react';
import Pride from 'react-canvas-confetti/dist/presets/fireworks';
import { TPresetInstanceProps } from 'react-canvas-confetti/dist/types';

import styles from './styles.module.css';

export const Fireworks = (props: TPresetInstanceProps) => <Pride {...props} className={styles.fireworks} />;