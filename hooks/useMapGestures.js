// hooks/useMapGestures.js
import { useState, useRef } from 'react';

export const useMapGestures = () => {
  const [scale, setScale] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [translateX, setTranslateX] = useState(0);
  const [translateY, setTranslateY] = useState(0);

  const baseScale = useRef(1);
  const baseRotation = useRef(0);
  const baseTranslateX = useRef(0);
  const baseTranslateY = useRef(0);

  const handlePinchGesture = (event) => {
    const newScale = baseScale.current * event.nativeEvent.scale;
    setScale(Math.max(0.5, Math.min(newScale, 3)));
  };

  const handlePinchStateChange = (event) => {
    if (event.nativeEvent.oldState === 4) {
      baseScale.current = scale;
    }
  };

  const handleRotationGesture = (event) => {
    const newRotation = baseRotation.current + event.nativeEvent.rotation;
    setRotation(newRotation);
  };

  const handleRotationStateChange = (event) => {
    if (event.nativeEvent.oldState === 4) {
      baseRotation.current = rotation;
    }
  };

  const handlePanGesture = (event) => {
    setTranslateX(baseTranslateX.current + event.nativeEvent.translationX);
    setTranslateY(baseTranslateY.current + event.nativeEvent.translationY);
  };

  const handlePanStateChange = (event) => {
    if (event.nativeEvent.oldState === 4) {
      baseTranslateX.current = translateX;
      baseTranslateY.current = translateY;
    }
  };

  const resetView = () => {
    setScale(1);
    setRotation(0);
    setTranslateX(0);
    setTranslateY(0);
    baseScale.current = 1;
    baseRotation.current = 0;
    baseTranslateX.current = 0;
    baseTranslateY.current = 0;
  };

  return {
    scale,
    rotation,
    translateX,
    translateY,
    handlePinchGesture,
    handlePinchStateChange,
    handleRotationGesture,
    handleRotationStateChange,
    handlePanGesture,
    handlePanStateChange,
    resetView
  };
};