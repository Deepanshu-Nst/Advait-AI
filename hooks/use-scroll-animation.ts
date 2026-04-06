'use client'

import { useScroll, useTransform, MotionValue } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

interface ScrollAnimationOptions {
  offset?: [number | string, number | string]
}

export function useScrollAnimation(options: ScrollAnimationOptions = {}) {
  const { offset = ['start end', 'end start'] } = options
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: offset as [string, string],
  })

  return { ref, scrollYProgress }
}

export function useParallax(scrollYProgress: MotionValue<number>, distance: number = 100) {
  return useTransform(scrollYProgress, [0, 1], [0, distance])
}

export function useOpacityAnimation(scrollYProgress: MotionValue<number>) {
  return useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 1])
}

export function useScaleAnimation(scrollYProgress: MotionValue<number>, scale: number = 0.8) {
  return useTransform(scrollYProgress, [0, 0.5, 1], [scale, 1, 1])
}
